"use client";

import { useState } from "react";
import { sampleLead } from "@/lib/mockData";
import { jobs } from "@/lib/mockData";
import { generateFeasibilityChecklist, generateMissingInfoMessage } from "@/lib/aiGenerators";
import StatusBadge from "@/components/StatusBadge";
import { Sparkles, Save, ArrowRight, MessageSquare, Copy, Check } from "lucide-react";

export default function LeadsPage() {
  const [lead, setLead] = useState(sampleLead);
  const [checklist, setChecklist] = useState("");
  const [missingMsg, setMissingMsg] = useState("");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [converted, setConverted] = useState(false);

  const job1027 = jobs.find((j) => j.id === "JOB-1027")!;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lead Management</h1>
          <p className="text-gray-500 text-sm mt-0.5">Capture new leads and generate feasibility checklists</p>
        </div>
        <StatusBadge status="New Lead" size="md" />
      </div>

      {/* Lead form */}
      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-800">Lead Details — LEAD-001</h2>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">JOB-1027 Pre-filled</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Customer Name</label>
            <input
              value={lead.customerName}
              onChange={(e) => setLead({ ...lead, customerName: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Contact Person</label>
            <input
              value={lead.contactPerson}
              onChange={(e) => setLead({ ...lead, contactPerson: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Phone</label>
            <input
              value={lead.phone}
              onChange={(e) => setLead({ ...lead, phone: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Email</label>
            <input
              value={lead.email}
              onChange={(e) => setLead({ ...lead, email: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Requirement Description</label>
            <textarea
              value={lead.requirementDescription}
              onChange={(e) => setLead({ ...lead, requirementDescription: e.target.value })}
              rows={3}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Drawing Reference</label>
            <input
              value={lead.drawingRef}
              onChange={(e) => setLead({ ...lead, drawingRef: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Drawing File Type</label>
            <select
              value={lead.drawingFileType}
              onChange={(e) => setLead({ ...lead, drawingFileType: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <option>DXF + PDF</option>
              <option>DXF Only</option>
              <option>PDF Only</option>
              <option>STEP</option>
              <option>Not Received</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Material</label>
            <input
              value={lead.material}
              onChange={(e) => setLead({ ...lead, material: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Thickness</label>
            <input
              value={lead.thickness}
              onChange={(e) => setLead({ ...lead, thickness: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Quantity</label>
            <input
              type="number"
              value={lead.quantity}
              onChange={(e) => setLead({ ...lead, quantity: Number(e.target.value) })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Expected Delivery</label>
            <input
              type="date"
              value={lead.expectedDelivery}
              onChange={(e) => setLead({ ...lead, expectedDelivery: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Notes</label>
            <textarea
              value={lead.notes}
              onChange={(e) => setLead({ ...lead, notes: e.target.value })}
              rows={2}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-900 transition"
          >
            {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Lead</>}
          </button>
          <button
            onClick={() => setChecklist(generateFeasibilityChecklist(job1027))}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
          >
            <Sparkles size={14} /> Generate Feasibility Checklist
          </button>
          <button
            onClick={() => setMissingMsg(generateMissingInfoMessage({ customerName: lead.contactPerson }))}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-purple-700 transition"
          >
            <MessageSquare size={14} /> Generate Missing Info Message
          </button>
          <button
            onClick={() => setConverted(true)}
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition"
          >
            <ArrowRight size={14} /> {converted ? "Converted to Quote ✓" : "Convert to Quote"}
          </button>
        </div>
      </div>

      {/* Feasibility Checklist Output */}
      {checklist && (
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <Sparkles size={16} className="text-blue-500" />
              AI-Generated Feasibility Checklist
            </h2>
            <button
              onClick={() => handleCopy("checklist", checklist)}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 border px-3 py-1.5 rounded-lg"
            >
              {copied === "checklist" ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
            </button>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono bg-gray-50 rounded-xl p-4 leading-relaxed border text-xs sm:text-sm">
            {checklist}
          </pre>
        </div>
      )}

      {/* Missing Info Message Output */}
      {missingMsg && (
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <MessageSquare size={16} className="text-purple-500" />
              Missing Information Request
            </h2>
            <button
              onClick={() => handleCopy("missingMsg", missingMsg)}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 border px-3 py-1.5 rounded-lg"
            >
              {copied === "missingMsg" ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
            </button>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono bg-purple-50 rounded-xl p-4 leading-relaxed border text-xs sm:text-sm">
            {missingMsg}
          </pre>
        </div>
      )}
    </div>
  );
}
