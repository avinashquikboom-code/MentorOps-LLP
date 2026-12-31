"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { ActivityLogRecord } from "@/lib/admin-types";

interface SimpleFormProps {
  endpoint: string;
  method?: "PUT" | "POST";
  title: string;
  description?: string;
  fields: {
    key: string;
    label: string;
    type: "text" | "textarea" | "boolean" | "list";
    placeholder?: string;
  }[];
  previewHero?: boolean;
}

export function SingleDocForm({
  endpoint,
  method = "PUT",
  title,
  description,
  fields,
  previewHero = false,
}: SimpleFormProps) {
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiFetch<Record<string, unknown>>(endpoint, {}, true)
      .then((data) => {
        if (!active) return;
        const next: Record<string, unknown> = { ...data };
        fields.forEach((f) => {
          if (f.type === "list" && Array.isArray(next[f.key])) {
            next[f.key] = (next[f.key] as string[]).join("\n");
          }
        });
        setForm(next);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Failed to load");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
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
        } else if (f.type === "boolean") {
          payload[f.key] = Boolean(val);
        } else {
          payload[f.key] = val ?? "";
        }
      });
      await apiFetch(endpoint, { method, body: JSON.stringify(payload) }, true);
      setSavedMsg("Changes saved & published to database.");
      setTimeout(() => setSavedMsg(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="py-10 text-center text-slate-400">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      {previewHero && (
        <div className="relative overflow-hidden rounded-2xl bg-[#002B45] p-6 sm:p-8 text-white shadow-md">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-[#00D5E5]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#00D5E5]">
              Live Hero Preview · {form.isEnabled ? "Enabled" : "Hidden"}
            </span>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold leading-tight">
              {String(form.heading || "")}{" "}
              <span className="text-[#00D5E5]">
                {String(form.highlightText || "")}
              </span>
            </h3>
            <p className="mt-2 text-sm text-slate-200 line-clamp-2">
              {String(form.description || "")}
            </p>
            <span className="mt-4 inline-flex rounded-lg bg-[#00D5E5] px-4 py-2 text-xs font-bold text-[#002B45]">
              {String(form.primaryCtaText || "Get Consultation")}
            </span>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-5"
      >
        <div>
          <h3 className="text-lg font-bold text-[#002B45]">{title}</h3>
          {description && (
            <p className="text-xs text-slate-500 mt-1">{description}</p>
          )}
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
            {error}
          </div>
        )}
        {savedMsg && (
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            {savedMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div
              key={field.key}
              className={field.type === "textarea" || field.type === "list" ? "md:col-span-2" : ""}
            >
              {field.type === "boolean" ? (
                <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 cursor-pointer">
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
                  </label>
                  {field.type === "textarea" || field.type === "list" ? (
                    <textarea
                      rows={3}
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
                  ) : (
                    <input
                      type="text"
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

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#002B45] px-6 py-3 text-sm font-bold text-white hover:bg-[#0a3d5c] disabled:opacity-60 cursor-pointer"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#00D5E5]" />
          ) : (
            <Save className="h-4 w-4 text-[#00D5E5]" />
          )}
          Save Changes
        </button>
      </form>
    </div>
  );
}

export function ActivityLogsModule() {
  const [logs, setLogs] = useState<ActivityLogRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<ActivityLogRecord[]>("/api/admin/logs", {}, true)
      .then(setLogs)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[640px]">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Entity</th>
              <th className="px-4 py-3">Details</th>
              <th className="px-4 py-3">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  Loading audit logs...
                </td>
              </tr>
            ) : logs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  No activity recorded yet.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-[#002B45]">
                    {log.userName}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-[#00D5E5]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#007a8a]">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{log.entity}</td>
                  <td className="px-4 py-3 text-slate-500 max-w-[260px] truncate">
                    {log.details || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                    {new Date(log.createdAt).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ProfileSettingsModule({
  currentName,
  onNameUpdated,
}: {
  currentName: string;
  onNameUpdated: (name: string) => void;
}) {
  const [name, setName] = useState(currentName);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    setError("");
    try {
      const updated = await apiFetch<{ name: string }>(
        "/api/auth/profile",
        {
          method: "PUT",
          body: JSON.stringify({
            name,
            ...(newPassword ? { currentPassword, newPassword } : {}),
          }),
        },
        true
      );
      onNameUpdated(updated.name);
      setCurrentPassword("");
      setNewPassword("");
      setMsg("Profile updated successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4"
    >
      <h3 className="text-lg font-bold text-[#002B45]">Profile &amp; Password</h3>
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}
      {msg && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-700">
          {msg}
        </div>
      )}
      <div>
        <label className="block text-xs font-bold uppercase text-[#002B45] mb-1">
          Display Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-bold uppercase text-[#002B45] mb-1">
          Current Password (only if changing)
        </label>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-bold uppercase text-[#002B45] mb-1">
          New Password
        </label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-xl bg-[#002B45] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
      >
        {saving && <Loader2 className="h-4 w-4 animate-spin text-[#00D5E5]" />}
        Update Profile
      </button>
    </form>
  );
}
