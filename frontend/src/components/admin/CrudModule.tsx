"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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
      } else {
        await apiFetch(
          endpoint,
          { method: "POST", body: JSON.stringify(payload) },
          true
        );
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
    await load();
    onChanged?.();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          {items.length} record{items.length === 1 ? "" : "s"} in PostgreSQL
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#002B45] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0a3d5c] cursor-pointer"
        >
          <Plus className="h-4 w-4 text-[#00D5E5]" />
          Add New
        </button>
      </div>

      {error && !drawerOpen && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {displayColumns.map((col) => (
                  <th key={col.key} className="px-4 py-3">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={displayColumns.length + 1} className="px-4 py-8 text-center text-slate-400">
                    Loading...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={displayColumns.length + 1} className="px-4 py-8 text-center text-slate-400">
                    No records yet. Click &ldquo;Add New&rdquo; to create one.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={String(item.id)} className="hover:bg-slate-50/70">
                    {displayColumns.map((col) => {
                      const val = item[col.key];
                      if (typeof val === "boolean") {
                        return (
                          <td key={col.key} className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                val
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-slate-200 text-slate-600"
                              }`}
                            >
                              {val ? "Yes" : "No"}
                            </span>
                          </td>
                        );
                      }
                      return (
                        <td
                          key={col.key}
                          className="px-4 py-3 text-slate-700 max-w-[260px] truncate"
                        >
                          {String(val ?? "—")}
                        </td>
                      );
                    })}
                    <td className="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#f4f7f9] px-2.5 py-1.5 text-xs font-semibold text-[#002B45] hover:bg-[#00D5E5]/30 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </button>
                      {allowDelete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(String(item.id))}
                          className="inline-flex rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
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

      {/* Right-Side Create/Edit Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#002B45] text-white">
              <h3 className="text-lg font-bold">
                {editingId ? `Edit ${title}` : `Add ${title}`}
              </h3>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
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
                    <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 cursor-pointer hover:bg-slate-50">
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
                      <label className="block text-xs font-bold uppercase text-[#002B45] mb-1">
                        {field.label}
                        {field.required ? " *" : ""}
                      </label>
                      {field.type === "textarea" || field.type === "list" ? (
                        <textarea
                          rows={field.type === "list" ? 3 : 3}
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
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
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
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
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
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                        />
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>

            <div className="p-5 border-t border-slate-100 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#002B45] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0a3d5c] disabled:opacity-60 cursor-pointer"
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
