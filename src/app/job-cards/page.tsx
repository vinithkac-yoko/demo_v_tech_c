"use client";

import { useState } from "react";
import { jobs } from "@/lib/mockData";
import { generateJobCard } from "@/lib/aiGenerators";
import StatusBadge from "@/components/StatusBadge";
import { Sparkles, Download, Printer, Send, CheckSquare, Copy, Check } from "lucide-react";

export default function JobCardsPage() {
  const job = jobs.find((j) => j.id === "JOB-1027")!;
  const [jobCard, setJobCard] = useState("");
  const [sent, setSent] = useState(false);
  const [tasksCreated, setTasksCreated] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(jobCard);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jobCard], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `JobCard_${job.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Cards</h1>
          <p className="text-gray-500 text-sm mt-0.5">Generate and manage production job cards</p>
        </div>
        <StatusBadge status={job.status} size="md" />
      </div>

      {/* Job Summary */}
      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="font-bold text-gray-800 text-lg">{job.id}</h2>
            <p className="text-gray-500 text-sm">{job.customerName} — {job.product}</p>
          </div>
          <button
            onClick={() => setJobCard(generateJobCard(job))}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
          >
            <Sparkles size={14} /> Generate Job Card
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Material</p>
            <p className="font-semibold text-gray-800">{job.material}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Thickness</p>
            <p className="font-semibold text-gray-800">{job.thickness}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Quantity</p>
            <p className="font-semibold text-gray-800">{job.quantity} pcs</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Due Date</p>
            <p className="font-semibold text-gray-800">{new Date(job.dueDate).toLocaleDateString("en-IN")}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Drawing Ref</p>
            <p className="font-semibold text-gray-800">{job.drawingRef}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 md:col-span-3">
            <p className="text-xs text-gray-500 mb-1">Special Notes</p>
            <p className="font-medium text-gray-700 text-sm">{job.notes}</p>
          </div>
        </div>
      </div>

      {/* Process Route Preview */}
      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <h2 className="font-bold text-gray-800 mb-4">Process Route</h2>
        <div className="space-y-2">
          {[
            { stage: "1", name: "Raw Material Issue", dept: "Stores", qc: false },
            { stage: "2", name: "Sheet Laser Cutting", dept: "Laser Bay", qc: true },
            { stage: "3", name: "Deburring / Edge Cleanup", dept: "Grinding", qc: false },
            { stage: "4", name: "Bending (Press Brake)", dept: "Bending Bay", qc: true },
            { stage: "5", name: "MIG Welding", dept: "Welding Bay", qc: true },
            { stage: "6", name: "Grinding & Finishing", dept: "Grinding", qc: false },
            { stage: "7", name: "Powder Coating", dept: "Outsource", qc: true },
            { stage: "8", name: "Quality Inspection", dept: "QC", qc: true },
            { stage: "9", name: "Packing", dept: "Packing Bay", qc: false },
            { stage: "10", name: "Dispatch", dept: "Dispatch", qc: false },
          ].map((s) => (
            <div key={s.stage} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                {s.stage}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{s.name}</p>
                <p className="text-xs text-gray-500">{s.dept}</p>
              </div>
              {s.qc && (
                <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium border border-blue-100">
                  QC Checkpoint
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Generated Job Card */}
      {jobCard && (
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <Sparkles size={16} className="text-blue-500" />
              Generated Job Card
            </h2>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-sm border px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50"
            >
              {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
            </button>
          </div>
          <pre className="whitespace-pre-wrap text-xs text-gray-700 font-mono bg-gray-50 rounded-xl p-4 leading-relaxed border">
            {jobCard}
          </pre>

          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-900 transition"
            >
              <Printer size={14} /> Print Job Card
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
            >
              <Download size={14} /> Download PDF Preview
            </button>
            <button
              onClick={() => setSent(true)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                sent ? "bg-green-100 text-green-700" : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              <Send size={14} /> {sent ? "Sent to Production Supervisor ✓" : "Send to Production Supervisor"}
            </button>
            <button
              onClick={() => setTasksCreated(true)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                tasksCreated ? "bg-green-100 text-green-700" : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              <CheckSquare size={14} /> {tasksCreated ? "Tasks Created ✓" : "Create Stage Tasks"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
