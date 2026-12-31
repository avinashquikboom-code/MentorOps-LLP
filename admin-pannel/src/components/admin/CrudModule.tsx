"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, X, Loader2, Search, CheckCircle2 } from "lucide-react";
import { apiFetch } from "@/lib/api";

export interface FieldConfig {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "boolean" | "select" | "list" | "date";
  options?: string[];
  placeholder?: string;
  required?: boolean;
}

interface CrudModuleProps {
  title: string;
  endpoint: string;
  fields: FieldConfig[];
  displayColumns: { key: string; label: string }[];
  defaultValues?: Record<string, unknown>;
  allowDelete?: boolean;
  onChanged?: () => void;
}

export function CrudModule({
  title,
  endpoint,
  fields,
  displayColumns,
  defaultValues = {},
  allowDelete = true,
  onChanged,
}: CrudModuleProps) {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const load = async () => {
    setLoading(true);
    try {
      const data = await apiFetch<Record<string, unknown>[]>(endpoint, {}, true);
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    apiFetch<Record<string, unknown>[]>(endpoint, {}, true)
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((err) => {
        if (active)
          setError(err instanceof Error ? err.message : "Failed to load records");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [endpoint]);

  const openCreate = () => {
    setEditingId(null);
    setError("");
    setForm({ isActive: true, order: items.length + 1, ...defaultValues });
    setDrawerOpen(true);
  };

  const openEdit = (item: Record<string, unknown>) => {
    setEditingId(String(item.id));
    setError("");
    const next: Record<string, unknown> = { ...item };
    fields.forEach((f) => {
      if (f.type === "list" && Array.isArray(next[f.key])) {
        next[f.key] = (next[f.key] as string[]).join("\n");
      }
      if (f.type === "date" && typeof next[f.key] === "string") {
        next[f.key] = (next[f.key] as string).slice(0, 10);
      }
    });
    setForm(next);
    setDrawerOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload: Record<string, unknown> = {};
      fields.forEach((f) => {
        const val = form[f.key];
        if (f.type === "list") {
          payload[f.key] = String(val ?? "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (f.type === "number") {
          payload[f.key] = Number(val ?? 0);
        } else if (f.type === "boolean") {
          payload[f.key] = Boolean(val);
        } else {
          payload[f.key] = val ?? "";
        }
      });

      if (editingId) {
        await apiFetch(
          `${endpoint}/${editingId}`,
          { method: "PUT", body: JSON.stringify(payload) },
          true
        );
        showToast(`${title} updated successfully.`);
      } else {
        await apiFetch(
          endpoint,
          { method: "POST", body: JSON.stringify(payload) },
          true
        );
        showToast(`${title} created successfully.`);
      }
      setDrawerOpen(false);
      await load();
      onChanged?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`Delete this ${title.toLowerCase()} record?`)) return;
    await apiFetch(`${endpoint}/${id}`, { method: "DELETE" }, true);
    showToast(`${title} deleted.`);
    await load();
    onChanged?.();
  };

  const filteredItems = search.trim()
    ? items.filter((item) =>
        displayColumns.some((col) =>
          String(item[col.key] ?? "")
            .toLowerCase()
            .includes(search.trim().toLowerCase())
        )
      )
    : items;

  return (
    <div className="space-y-4 animate-panel-fade">
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-xl bg-[#001829] px-4 py-3 text-xs font-bold text-white shadow-xl border border-[#00D5E5]/40 animate-panel-fade">
          <CheckCircle2 className="h-4 w-4 text-[#00D5E5]" />
          {toast}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white p-4 border border-slate-200/80 shadow-sm">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${title.toLowerCase()}s...`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-3 py-2 text-sm focus:bg-white focus:border-[#00D5E5] focus:outline-none focus:ring-4 focus:ring-[#00D5E5]/15 transition-all"
            />
          </div>
          <span className="hidden md:inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {filteredItems.length} record{filteredItems.length === 1 ? "" : "s"}
          </span>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002B45] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0a3d5c] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4 text-[#00D5E5]" />
          Add {title}
        </button>
      </div>

      {error && !drawerOpen && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200/70">
              <tr>
                {displayColumns.map((col) => (
                  <th key={col.key} className="px-5 py-3.5">
                    {col.label}
                  </th>
                ))}
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={displayColumns.length + 1} className="px-5 py-10 text-center text-slate-400">
                    Loading records...
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={displayColumns.length + 1} className="px-5 py-10 text-center text-slate-400">
                    No matching records found.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={String(item.id)} className="hover:bg-[#f4f7fa]/70 transition-colors">
                    {displayColumns.map((col, colIdx) => {
                      const val = item[col.key];
                      if (typeof val === "boolean") {
                        return (
                          <td key={col.key} className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                                val
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-slate-100 text-slate-500 border-slate-200"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  val ? "bg-emerald-500" : "bg-slate-400"
                                }`}
                              />
                              {val ? "Active" : "Inactive"}
                            </span>
                          </td>
                        );
                      }
                      return (
                        <td
                          key={col.key}
                          className={`px-5 py-3.5 max-w-[260px] truncate ${
                            colIdx === 0
                              ? "font-bold text-[#002B45]"
                              : "text-slate-600"
                          }`}
                        >
                          {String(val ?? "—")}
                        </td>
                      );
                    })}
                    <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-[#002B45] hover:border-[#00D5E5] hover:bg-[#00D5E5]/10 transition-colors cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5 text-[#00a9b8]" /> Edit
                      </button>
                      {allowDelete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(String(item.id))}
                          className="inline-flex rounded-lg border border-transparent p-1.5 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right-Side Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#001829]/50 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 bg-[#001829] text-white">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#00D5E5]">
                  Content Editor
                </p>
                <h3 className="text-lg font-extrabold mt-0.5">
                  {editingId ? `Edit ${title}` : `New ${title}`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-xl p-2 bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-4 flex-1 overflow-y-auto">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {error}
                </div>
              )}

              {fields.map((field) => (
                <div key={field.key}>
                  {field.type === "boolean" ? (
                    <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 cursor-pointer hover:border-[#00D5E5] transition-colors">
                      <input
                        type="checkbox"
                        checked={Boolean(form[field.key])}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            [field.key]: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-[#002B45]"
                      />
                      <span className="text-sm font-semibold text-[#002B45]">
                        {field.label}
                      </span>
                    </label>
                  ) : (
                    <>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {field.label}
                        {field.required ? " *" : ""}
                      </label>
                      {field.type === "textarea" || field.type === "list" ? (
                        <textarea
                          rows={3}
                          required={field.required}
                          value={String(form[field.key] ?? "")}
                          placeholder={
                            field.placeholder ||
                            (field.type === "list" ? "One item per line" : "")
                          }
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              [field.key]: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm resize-none focus:bg-white focus:border-[#00D5E5] focus:outline-none focus:ring-4 focus:ring-[#00D5E5]/15 transition-all"
                        />
                      ) : field.type === "select" ? (
                        <select
                          value={String(form[field.key] ?? field.options?.[0] ?? "")}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              [field.key]: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#00D5E5] focus:outline-none focus:ring-4 focus:ring-[#00D5E5]/15 transition-all"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          required={field.required && !(editingId && field.key === "password")}
                          value={String(form[field.key] ?? "")}
                          placeholder={field.placeholder}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              [field.key]: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#00D5E5] focus:outline-none focus:ring-4 focus:ring-[#00D5E5]/15 transition-all"
                        />
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>

            <div className="p-5 border-t border-slate-200/80 bg-slate-50/60 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#002B45] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0a3d5c] disabled:opacity-60 cursor-pointer"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin text-[#00D5E5]" />}
                {editingId ? "Update Record" : "Create Record"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
