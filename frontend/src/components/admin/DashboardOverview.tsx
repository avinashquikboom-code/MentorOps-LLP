"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
import {
  Inbox,
  Sparkles,
  CalendarClock,
  Wrench,
  Briefcase,
  Factory,
  ArrowRight,
} from "lucide-react";
import type { DashboardResponse, LeadStatus } from "@/lib/admin-types";

const STATUS_COLORS: Record<LeadStatus, string> = {
  NEW: "#00D5E5",
  CONTACTED: "#3b82f6",
  IN_PROGRESS: "#f59e0b",
  CONVERTED: "#10b981",
  CLOSED: "#64748b",
};

interface DashboardOverviewProps {
  data: DashboardResponse | null;
  loading: boolean;
  onNavigate: (tab: string) => void;
}

export function DashboardOverview({
  data,
  loading,
  onNavigate,
}: DashboardOverviewProps) {
  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 animate-pulse">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-white border border-slate-200" />
        ))}
      </div>
    );
  }

  const cards = [
    { label: "Total Enquiries", value: data.kpis.totalEnquiries, icon: Inbox, accent: "text-[#002B45] bg-[#002B45]/10", tab: "enquiries" },
    { label: "New Enquiries", value: data.kpis.newEnquiries, icon: Sparkles, accent: "text-[#008fa0] bg-[#00D5E5]/20", tab: "enquiries" },
    { label: "Consultations", value: data.kpis.totalConsultations, icon: CalendarClock, accent: "text-indigo-700 bg-indigo-50", tab: "consultations" },
    { label: "Services", value: data.kpis.totalServices, icon: Wrench, accent: "text-emerald-700 bg-emerald-50", tab: "services" },
    { label: "Projects", value: data.kpis.totalProjects, icon: Briefcase, accent: "text-amber-700 bg-amber-50", tab: "projects" },
    { label: "Industries", value: data.kpis.totalIndustries, icon: Factory, accent: "text-sky-700 bg-sky-50", tab: "industries" },
  ];

  const nonZeroStatuses = data.statusBreakdown.filter((s) => s.count > 0);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="text-left rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:border-[#00D5E5] hover:shadow-md transition-all cursor-pointer"
            >
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#002B45]">
                {card.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-500">
                {card.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-[#002B45]">
                Monthly Enquiry Analytics
              </h3>
              <p className="text-xs text-slate-500">Last 6 months incoming leads</p>
            </div>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyEnquiries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#475569" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#475569" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="enquiries" fill="#002B45" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <h3 className="text-base font-bold text-[#002B45]">
            Enquiry Status Breakdown
          </h3>
          <p className="text-xs text-slate-500 mb-3">Distribution by pipeline stage</p>
          <div className="h-[210px] w-full">
            {nonZeroStatuses.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={nonZeroStatuses}
                    dataKey="count"
                    nameKey="status"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {nonZeroStatuses.map((entry) => (
                      <Cell
                        key={entry.status}
                        fill={STATUS_COLORS[entry.status]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">
                No enquiry data yet
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.statusBreakdown.map((item) => (
              <span
                key={item.status}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: STATUS_COLORS[item.status] }}
                />
                {item.status.replace("_", " ")} ({item.count})
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Enquiries & Consultations */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-base font-bold text-[#002B45]">Recent Enquiries</h3>
            <button
              type="button"
              onClick={() => onNavigate("enquiries")}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#008fa0] hover:text-[#002B45] cursor-pointer"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.recentEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#002B45]">{enq.name}</p>
                      <p className="text-xs text-slate-500">{enq.company || enq.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{enq.service}</td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                        style={{ backgroundColor: STATUS_COLORS[enq.status] }}
                      >
                        {enq.status.replace("_", " ")}
                      </span>
                    </td>
                  </tr>
                ))}
                {data.recentEnquiries.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-4 py-6 text-center text-slate-400">
                      No recent enquiries.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-base font-bold text-[#002B45]">
              Recent Consultation Requests
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("consultations")}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#008fa0] hover:text-[#002B45] cursor-pointer"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.recentConsultations.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#002B45]">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.service}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{c.phone}</td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                        style={{ backgroundColor: STATUS_COLORS[c.status] }}
                      >
                        {c.status.replace("_", " ")}
                      </span>
                    </td>
                  </tr>
                ))}
                {data.recentConsultations.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-4 py-6 text-center text-slate-400">
                      No recent consultation requests.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
