"use client";

import { useState } from "react";
import { jobs } from "@/lib/mockData";
import { Job } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";
import { ArrowRight, X, Check } from "lucide-react";
import clsx from "clsx";

const STAGE_ORDER = [
  "Material Ready",
  "Sheet Laser",
  "Tube Laser Outsourcing",
  "Bending",
  "Fabrication",
  "Grinding",
  "Powder Coating",
  "Packing",
  "Dispatch Ready",
  "Completed",
];

// Map job statuses to board columns
function getColumn(status: string): string {
  if (status === "Material Shortage") return "Material Ready";
  if (status === "New Lead" || status === "Quote Pending") return "Material Ready";
  if (STAGE_ORDER.includes(status)) return status;
  return "Material Ready";
}

interface UpdateModal {
  job: Job;
  completedQty: number;
  pendingQty: number;
  remarks: string;
  updatedBy: string;
}

export default function ProductionBoardPage() {
  const [jobStages, setJobStages] = useState<Record<string, string>>(
    Object.fromEntries(jobs.map((j) => [j.id, getColumn(j.status)]))
  );
  const [modal, setModal] = useState<UpdateModal | null>(null);
  const [stageUpdateMsg, setStageUpdateMsg] = useState<string | null>(null);

  const getJobsInStage = (stage: string) =>
    jobs.filter((j) => jobStages[j.id] === stage);

  const moveToNext = (job: Job) => {
    setModal({
      job,
      completedQty: job.quantity,
      pendingQty: 0,
      remarks: "",
      updatedBy: "Production Supervisor",
    });
  };

  const confirmMove = () => {
    if (!modal) return;
    const currentStage = jobStages[modal.job.id];
    const nextIdx = STAGE_ORDER.indexOf(currentStage) + 1;
    if (nextIdx < STAGE_ORDER.length) {
      setJobStages((prev) => ({ ...prev, [modal.job.id]: STAGE_ORDER[nextIdx] }));
      setStageUpdateMsg(
        `✅ ${modal.job.id} moved to "${STAGE_ORDER[nextIdx]}"\n` +
        `Completed: ${modal.completedQty} pcs | Pending: ${modal.pendingQty} pcs\n` +
        `Remarks: ${modal.remarks || "None"} | Updated by: ${modal.updatedBy}\n` +
        `Time: ${new Date().toLocaleTimeString("en-IN")}`
      );
    }
    setModal(null);
    setTimeout(() => setStageUpdateMsg(null), 5000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Production Board</h1>
          <p className="text-gray-500 text-sm mt-0.5">Kanban view of all jobs across production stages</p>
        </div>
      </div>

      {/* Stage update notification */}
      {stageUpdateMsg && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <pre className="text-sm text-green-800 whitespace-pre-wrap font-mono">{stageUpdateMsg}</pre>
        </div>
      )}

      {/* Kanban Board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {STAGE_ORDER.map((stage) => {
            const stageJobs = getJobsInStage(stage);
            return (
              <div key={stage} className="w-52 flex-shrink-0">
                <div className="bg-gray-100 rounded-xl px-3 py-2 mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-600 truncate">{stage}</span>
                  <span className="bg-white text-gray-700 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                    {stageJobs.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {stageJobs.map((job) => (
                    <div
                      key={job.id}
                      className={clsx(
                        "bg-white rounded-xl border shadow-sm p-3 text-sm",
                        job.riskLevel === "Delayed" && "border-l-4 border-l-red-400",
                        job.riskLevel === "At Risk" && "border-l-4 border-l-orange-400",
                        job.riskLevel === "Ready" && "border-l-4 border-l-emerald-400",
                        job.riskLevel === "On Track" && "border-l-4 border-l-green-300",
                      )}
                    >
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <span className="font-bold text-gray-800 text-xs">{job.id}</span>
                        <StatusBadge status={job.riskLevel} size="xs" />
                      </div>
                      <p className="text-xs text-gray-500 mb-1">{job.customerName}</p>
                      <p className="text-xs font-medium text-gray-700 leading-tight mb-2">{job.product}</p>
                      <p className="text-xs text-gray-400">
                        Due: {new Date(job.dueDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                      </p>
                      {stage !== "Completed" && (
                        <button
                          onClick={() => moveToNext(job)}
                          className="mt-2 w-full flex items-center justify-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium py-1.5 rounded-lg transition"
                        >
                          <ArrowRight size={10} /> Move Next
                        </button>
                      )}
                    </div>
                  ))}
                  {stageJobs.length === 0 && (
                    <div className="border-2 border-dashed border-gray-200 rounded-xl h-16 flex items-center justify-center">
                      <span className="text-xs text-gray-300">Empty</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stage Update Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800">Stage Update — {modal.job.id}</h2>
              <button onClick={() => setModal(null)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Moving <strong>{modal.job.product}</strong> to next stage
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Completed Qty</label>
                  <input
                    type="number"
                    value={modal.completedQty}
                    onChange={(e) => setModal({ ...modal, completedQty: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Pending Qty</label>
                  <input
                    type="number"
                    value={modal.pendingQty}
                    onChange={(e) => setModal({ ...modal, pendingQty: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Remarks</label>
                <textarea
                  value={modal.remarks}
                  onChange={(e) => setModal({ ...modal, remarks: e.target.value })}
                  placeholder="Add stage completion remarks..."
                  rows={2}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Updated By</label>
                <input
                  value={modal.updatedBy}
                  onChange={(e) => setModal({ ...modal, updatedBy: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setModal(null)}
                className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmMove}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
              >
                <Check size={14} /> Confirm Move
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
