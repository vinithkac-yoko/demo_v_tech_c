"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { jobs, kpiData, productionStages } from "@/lib/mockData";
import StatusBadge from "@/components/StatusBadge";
import { AlertTriangle, TrendingDown, CheckCircle2, Clock, Bot, Eye, ArrowRight } from "lucide-react";
import clsx from "clsx";

const kpiCards = [
  { label: "Today's Leads", value: kpiData.todaysLeads, color: "text-blue-600", bg: "bg-blue-50", icon: "📋" },
  { label: "Quotes Pending", value: kpiData.quotesPending, color: "text-yellow-600", bg: "bg-yellow-50", icon: "📄" },
  { label: "PO Confirmed", value: kpiData.poConfirmed, color: "text-green-600", bg: "bg-green-50", icon: "✅" },
  { label: "Jobs in Production", value: kpiData.jobsInProduction, color: "text-indigo-600", bg: "bg-indigo-50", icon: "🏭" },
  { label: "Jobs Delayed", value: kpiData.jobsDelayed, color: "text-red-600", bg: "bg-red-50", icon: "⚠️" },
  { label: "Material Shortage", value: kpiData.rawMaterialShortage, color: "text-orange-600", bg: "bg-orange-50", icon: "📦" },
  { label: "Ready for Dispatch", value: kpiData.readyForDispatch, color: "text-emerald-600", bg: "bg-emerald-50", icon: "🚚" },
];

function getRiskIcon(risk: string) {
  if (risk === "Delayed") return <AlertTriangle size={13} className="text-red-500" />;
  if (risk === "At Risk") return <TrendingDown size={13} className="text-orange-500" />;
  if (risk === "Ready") return <CheckCircle2 size={13} className="text-emerald-500" />;
  if (risk === "On Track") return <CheckCircle2 size={13} className="text-green-500" />;
  return <Clock size={13} className="text-gray-400" />;
}

export default function DashboardPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <Link
          href="/ai-assistant"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition shadow"
        >
          <Bot size={15} /> Ask AI
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {kpiCards.map((kpi) => (
          <div key={kpi.label} className={`${kpi.bg} rounded-2xl p-4 text-center`}>
            <div className="text-2xl mb-1">{kpi.icon}</div>
            <div className={`text-3xl font-bold ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-500 mt-1 leading-tight">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Workflow Pipeline */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <h2 className="font-semibold text-gray-700 mb-3 text-sm">Production Workflow Pipeline</h2>
        <div className="flex items-center gap-1 overflow-x-auto pb-2">
          {productionStages.map((stage, i) => (
            <div key={stage} className="flex items-center gap-1 flex-shrink-0">
              <div className="bg-gradient-to-b from-blue-50 to-indigo-50 border border-blue-200 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap">
                {stage}
              </div>
              {i < productionStages.length - 1 && (
                <ArrowRight size={12} className="text-gray-300 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Job Cards Grid */}
      <div>
        <h2 className="font-bold text-gray-800 mb-4 text-lg">All Jobs ({jobs.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className={clsx(
                "bg-white rounded-2xl border shadow-sm p-4 flex flex-col gap-3 hover:shadow-md transition-shadow",
                job.riskLevel === "Delayed" && "border-red-200",
                job.riskLevel === "At Risk" && "border-orange-200",
                job.riskLevel === "Ready" && "border-emerald-200",
                job.riskLevel === "On Track" && "border-green-100",
                job.riskLevel === "New" && "border-blue-200",
                job.riskLevel === "Waiting" && "border-gray-200"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-gray-800 text-sm">{job.id}</p>
                  <p className="text-xs text-gray-500">{job.customerName}</p>
                </div>
                <StatusBadge status={job.riskLevel} size="xs" />
              </div>

              <div>
                <p className="font-semibold text-gray-700 text-sm">{job.product}</p>
                <p className="text-xs text-gray-400 mt-0.5">{job.material}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <StatusBadge status={job.status} size="xs" />
                <span className="flex items-center gap-1">
                  {getRiskIcon(job.riskLevel)}
                  Due {new Date(job.dueDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                </span>
              </div>

              <div className="flex gap-2 mt-auto pt-1">
                <Link
                  href={`/production-board`}
                  className="flex-1 flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium py-2 rounded-lg transition"
                >
                  <Eye size={12} /> View
                </Link>
                <Link
                  href="/ai-assistant"
                  className="flex-1 flex items-center justify-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium py-2 rounded-lg transition"
                >
                  <Bot size={12} /> Ask AI
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
