"use client";

import {
  AreaChart,
  Area,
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
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarClock,
  Factory,
  Inbox,
  Plus,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { DashboardResponse, LeadStatus } from "@/lib/admin-types";

const STATUS_META: Record<LeadStatus, { color: string; pill: string; label: string }> = {
  NEW: { color: "#00D5E5", pill: "bg-cyan-50 text-cyan-700 border-cyan-200", label: "New" },
  CONTACTED: { color: "#3b82f6", pill: "bg-blue-50 text-blue-700 border-blue-200", label: "Contacted" },
  IN_PROGRESS: { color: "#f59e0b", pill: "bg-amber-50 text-amber-700 border-amber-200", label: "In Progress" },
  CONVERTED: { color: "#10b981", pill: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Converted" },
  CLOSED: { color: "#64748b", pill: "bg-slate-100 text-slate-600 border-slate-200", label: "Closed" },
};

interface DashboardOverviewProps {
  userName?: string;
  data: DashboardResponse | null;
  loading: boolean;
  onNavigate: (tab: string) => void;
}

export function DashboardOverview({
  userName,
  data,
  loading,
  onNavigate,
}: DashboardOverviewProps) {
  if (loading || !data) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 rounded-3xl bg-white border border-slate-200" />
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-white border border-slate-200" />
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 h-80 rounded-2xl bg-white border border-slate-200" />
          <div className="xl:col-span-4 h-80 rounded-2xl bg-white border border-slate-200" />
        </div>
      </div>
    );
  }

  const cards = [
    {
      label: "Total Enquiries",
      value: data.kpis.totalEnquiries,
      sub: "All incoming leads",
      icon: Inbox,
      iconBg: "bg-[#002B45] text-[#00D5E5]",
      tab: "enquiries",
    },
    {
      label: "New Enquiries",
      value: data.kpis.newEnquiries,
      sub: "Needs attention",
      icon: Sparkles,
      iconBg: "bg-[#00D5E5]/20 text-[#008fa0]",
      tab: "enquiries",
    },
    {
      label: "Consultations",
      value: data.kpis.totalConsultations,
      sub: "Booked requests",
      icon: CalendarClock,
      iconBg: "bg-indigo-100 text-indigo-700",
      tab: "consultations",
    },
    {
      label: "Active Services",
      value: data.kpis.totalServices,
      sub: "Lifecycle offerings",
      icon: Wrench,
      iconBg: "bg-emerald-100 text-emerald-700",
      tab: "services",
    },
    {
      label: "Projects",
      value: data.kpis.totalProjects,
      sub: "Published case studies",
      icon: Briefcase,
      iconBg: "bg-amber-100 text-amber-700",
      tab: "projects",
    },
    {
      label: "Industries",
      value: data.kpis.totalIndustries,
      sub: "Sectors served",
      icon: Factory,
      iconBg: "bg-sky-100 text-sky-700",
      tab: "industries",
    },
  ];

  const nonZeroStatuses = data.statusBreakdown.filter((s) => s.count > 0);
  const firstName = userName?.split(" ")[0] || "Admin";

  return (
    <div className="space-y-6 animate-panel-fade">
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#001829] via-[#002B45] to-[#0a4a6e] p-6 sm:p-7 text-white shadow-lg shadow-[#002B45]/10">
        <div className="absolute inset-0 bg-engineering-grid opacity-35 pointer-events-none" />
        <div
          className="absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#00D5E5]/20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#00D5E5]">
              Executive Overview
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
              Good day, {firstName}
            </h2>
            <p className="mt-1 text-sm text-slate-300 max-w-xl">
              Monitor incoming industrial HVAC enquiries, consultation requests,
              and live website content in one command center.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#00D5E5] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#002B45] hover:bg-[#00c1d1] transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Manage Projects
            </button>
            <button
              type="button"
              onClick={() => onNavigate("enquiries")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 backdrop-blur-sm transition-colors cursor-pointer"
            >
              Review Leads
              <ArrowUpRight className="h-4 w-4 text-[#00D5E5]" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="group relative text-left rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:border-[#00D5E5] hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer overflow-hidden"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-[#00a9b8] transition-colors" />
              </div>
              <p className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#002B45]">
                {card.value}
              </p>
              <p className="mt-1 text-xs font-bold text-slate-700">
                {card.label}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">{card.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="text-base font-bold text-[#002B45]">
                Monthly Enquiry Trend
              </h3>
              <p className="text-xs text-slate-500">
                Incoming website leads over the past 6 months
              </p>
            </div>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
              Live PostgreSQL Data
            </span>
          </div>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.monthlyEnquiries}>
                <defs>
                  <linearGradient id="enquiryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D5E5" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#00D5E5" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 10px 25px -5px rgba(0,43,69,0.12)",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="enquiries"
                  stroke="#002B45"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#enquiryGrad)"
                  activeDot={{ r: 6, fill: "#00D5E5", stroke: "#002B45", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-sm flex flex-col">
          <div>
            <h3 className="text-base font-bold text-[#002B45]">
              Lead Pipeline Status
            </h3>
            <p className="text-xs text-slate-500">
              Breakdown across workflow stages
            </p>
          </div>

          <div className="relative h-[210px] w-full my-2">
            {nonZeroStatuses.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={nonZeroStatuses}
                      dataKey="count"
                      nameKey="status"
                      innerRadius={58}
                      outerRadius={84}
                      paddingAngle={4}
                    >
                      {nonZeroStatuses.map((entry) => (
                        <Cell
                          key={entry.status}
                          fill={STATUS_META[entry.status].color}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-[#002B45]">
                    {data.kpis.totalEnquiries}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Total Leads
                  </span>
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">
                No enquiry data yet
              </div>
            )}
          </div>

          <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
            {data.statusBreakdown.map((item) => (
              <div
                key={item.status}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-1.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 text-slate-600 truncate">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: STATUS_META[item.status].color }}
                  />
                  {STATUS_META[item.status].label}
                </span>
                <span className="font-bold text-[#002B45] ml-1">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-[#002B45]">Recent Enquiries</h3>
              <p className="text-xs text-slate-400">Latest contact form submissions</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("enquiries")}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#002B45] hover:bg-[#00D5E5]/20 cursor-pointer"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {data.recentEnquiries.map((enq) => (
              <div
                key={enq.id}
                onClick={() => onNavigate("enquiries")}
                className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3.5 hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#002B45]/8 text-xs font-extrabold text-[#002B45]">
                    {enq.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#002B45] truncate">
                      {enq.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {enq.company || enq.email} · {enq.service}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_META[enq.status].pill}`}
                >
                  {STATUS_META[enq.status].label}
                </span>
              </div>
            ))}
            {data.recentEnquiries.length === 0 && (
              <p className="px-6 py-8 text-center text-sm text-slate-400">
                No enquiries yet.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-[#002B45]">
                Recent Consultations
              </h3>
              <p className="text-xs text-slate-400">Latest callback &amp; audit requests</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("consultations")}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#002B45] hover:bg-[#00D5E5]/20 cursor-pointer"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {data.recentConsultations.map((c) => (
              <div
                key={c.id}
                onClick={() => onNavigate("consultations")}
                className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3.5 hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00D5E5]/20 text-xs font-extrabold text-[#002B45]">
                    {c.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#002B45] truncate">
                      {c.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {c.phone} · {c.service}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_META[c.status].pill}`}
                >
                  {STATUS_META[c.status].label}
                </span>
              </div>
            ))}
            {data.recentConsultations.length === 0 && (
              <p className="px-6 py-8 text-center text-sm text-slate-400">
                No consultations yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
