"use client";

import { useEffect, useState } from "react";
import { Download, Search, X, Mail, Phone, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { exportToCsv } from "@/lib/csv";
import type {
  ConsultationRecord,
  EnquiryRecord,
  LeadStatus,
} from "@/lib/admin-types";

const STATUSES: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "IN_PROGRESS",
  "CONVERTED",
  "CLOSED",
];

const STATUS_STYLE: Record<LeadStatus, string> = {
  NEW: "bg-[#00D5E5]/20 text-[#007a8a]",
  CONTACTED: "bg-blue-100 text-blue-800",
  IN_PROGRESS: "bg-amber-100 text-amber-800",
  CONVERTED: "bg-emerald-100 text-emerald-800",
  CLOSED: "bg-slate-200 text-slate-700",
};

interface LeadsModuleProps {
  mode: "enquiries" | "consultations";
  onUpdated?: () => void;
}

type LeadItem = EnquiryRecord | ConsultationRecord;

export function LeadsModule({ mode, onUpdated }: LeadsModuleProps) {
  const [items, setItems] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selected, setSelected] = useState<LeadItem | null>(null);
  const [editStatus, setEditStatus] = useState<LeadStatus>("NEW");
  const [assignedTo, setAssignedTo] = useState("");
  const [internalNotes, setInternalNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const endpoint = mode === "enquiries" ? "/api/admin/enquiries" : "/api/admin/consultations";

  const load = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set("q", search.trim());
      if (statusFilter !== "ALL") qs.set("status", statusFilter);
      const data = await apiFetch<LeadItem[]>(
        `${endpoint}?${qs.toString()}`,
        {},
        true
      );
      setItems(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams();
    if (statusFilter !== "ALL") qs.set("status", statusFilter);
    apiFetch<LeadItem[]>(`${endpoint}?${qs.toString()}`, {}, true)
      .then((data) => {
        if (active) setItems(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [endpoint, statusFilter]);

  const openLead = (item: LeadItem) => {
    setSelected(item);
    setEditStatus(item.status);
    setAssignedTo(item.assignedTo || "");
    setInternalNotes(item.internalNotes || "");
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await apiFetch(
        `${endpoint}/${selected.id}`,
        {
          method: "PUT",
          body: JSON.stringify({
            status: editStatus,
            assignedTo,
            internalNotes,
          }),
        },
        true
      );
      setSelected(null);
      await load();
      onUpdated?.();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this record permanently?")) return;
    await apiFetch(`${endpoint}/${id}`, { method: "DELETE" }, true);
    if (selected?.id === id) setSelected(null);
    await load();
    onUpdated?.();
  };

  const handleExport = () => {
    exportToCsv(
      `mentorops-${mode}-${new Date().toISOString().slice(0, 10)}.csv`,
      items.map((item) => ({
        Name: item.name,
        Company: item.company || "",
        Email: item.email,
        Phone: item.phone,
        Service: item.service,
        Status: item.status,
        AssignedTo: item.assignedTo || "",
        Notes:
          "message" in item ? item.message : item.notes || "",
        InternalNotes: item.internalNotes || "",
        Date: new Date(item.createdAt).toLocaleDateString("en-IN"),
      }))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
              placeholder="Search name, company, email..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
          >
            <option value="ALL">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace("_", " ")}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={load}
            className="rounded-xl bg-[#002B45] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0a3d5c] cursor-pointer"
          >
            Filter
          </button>
        </div>

        <button
          type="button"
          onClick={handleExport}
          disabled={items.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#002B45] hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
        >
          <Download className="h-4 w-4 text-[#008fa0]" />
          Export CSV / Excel
        </button>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px]">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                    Loading records...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                    No matching records found.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#002B45]">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.company || "—"}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs text-slate-700">{item.email}</p>
                      <p className="text-xs text-slate-500">{item.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{item.service}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          STATUS_STYLE[item.status]
                        }`}
                      >
                        {item.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openLead(item)}
                        className="rounded-lg bg-[#00D5E5]/20 px-3 py-1.5 text-xs font-bold text-[#002B45] hover:bg-[#00D5E5] cursor-pointer"
                      >
                        Manage
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label="Delete lead"
                        className="inline-flex rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right-Side Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#002B45] text-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#00D5E5]">
                  {mode === "enquiries" ? "Enquiry Details" : "Consultation Request"}
                </p>
                <h3 className="text-lg font-bold">{selected.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 flex-1">
              <div className="rounded-xl bg-[#f4f7f9] p-4 space-y-2 text-sm">
                <p className="font-semibold text-[#002B45]">
                  {selected.company || "Individual / Unspecified Company"}
                </p>
                <div className="flex flex-wrap gap-3 text-xs">
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1 text-[#008fa0] font-semibold"
                  >
                    <Mail className="h-3.5 w-3.5" /> {selected.email}
                  </a>
                  <a
                    href={`tel:${selected.phone}`}
                    className="inline-flex items-center gap-1 text-[#002B45] font-semibold"
                  >
                    <Phone className="h-3.5 w-3.5" /> {selected.phone}
                  </a>
                </div>
                <p className="text-xs text-slate-500 pt-1">
                  Service: <span className="font-semibold text-[#002B45]">{selected.service}</span>
                </p>
                <p className="text-slate-700 pt-2 border-t border-slate-200 whitespace-pre-wrap">
                  {"message" in selected
                    ? selected.message
                    : selected.notes || "No additional notes provided."}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#002B45] mb-1">
                  Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as LeadStatus)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#002B45] mb-1">
                  Assigned Employee
                </label>
                <input
                  type="text"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="e.g. Rajesh Patel (Sales Eng.)"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#002B45] mb-1">
                  Internal Notes
                </label>
                <textarea
                  rows={4}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Add follow-up remarks, site visit date, or quote status..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm resize-none"
                />
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="rounded-xl bg-[#002B45] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0a3d5c] disabled:opacity-60 cursor-pointer"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
