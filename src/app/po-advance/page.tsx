"use client";

import { useState } from "react";
import { jobs } from "@/lib/mockData";
import { generateAdvanceFollowup } from "@/lib/aiGenerators";
import StatusBadge from "@/components/StatusBadge";
import SafetyModal from "@/components/SafetyModal";
import { Sparkles, Copy, Check, CheckCircle2, MessageSquare, Mail, Edit2, AlertCircle } from "lucide-react";

export default function PoAdvancePage() {
  const job = jobs.find((j) => j.id === "JOB-1027")!;
  const [advanceMessage, setAdvanceMessage] = useState("");
  const [advanceReceived, setAdvanceReceived] = useState(false);
  const [showSafety, setShowSafety] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const fullMessage = generateAdvanceFollowup(job);
  const waMessage = fullMessage.split("--- EMAIL DRAFT ---")[0].replace("--- WHATSAPP MESSAGE ---", "").trim();
  const emailMessage = fullMessage.split("--- EMAIL DRAFT ---")[1]?.trim() ?? "";

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">PO & Advance Management</h1>
          <p className="text-gray-500 text-sm mt-0.5">Track purchase order and advance payment for JOB-1027</p>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Quote Status", value: "Approved", status: "Approved" },
          { label: "PO Status", value: "Received", status: "Approved" },
          { label: "Advance Payment", value: advanceReceived ? "Received" : "Pending", status: advanceReceived ? "Approved" : "Pending" },
          { label: "Production Release", value: advanceReceived ? "Released" : "Blocked", status: advanceReceived ? "On Track" : "At Risk" },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-2xl border shadow-sm p-4">
            <p className="text-xs text-gray-500 font-medium mb-2">{item.label}</p>
            <StatusBadge status={item.status} size="sm" />
            <p className="text-sm font-semibold text-gray-700 mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Alert */}
      {!advanceReceived && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-800 text-sm">Advance Payment Pending</p>
            <p className="text-amber-700 text-sm mt-1">
              50% advance of <strong>₹11,210</strong> is pending from Karthik Industries. Production cannot be released until advance is received.
            </p>
          </div>
        </div>
      )}

      {advanceReceived && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-start gap-3">
          <CheckCircle2 size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-800 text-sm">Advance Received — Production Released!</p>
            <p className="text-green-700 text-sm mt-1">
              ₹11,210 advance payment confirmed. JOB-1027 is now released for production scheduling.
            </p>
          </div>
        </div>
      )}

      {/* Job Summary */}
      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <h2 className="font-bold text-gray-800 mb-4">Job Summary — {job.id}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div><span className="text-gray-500">Customer:</span> <span className="font-medium">{job.customerName}</span></div>
          <div><span className="text-gray-500">Product:</span> <span className="font-medium">{job.product}</span></div>
          <div><span className="text-gray-500">Quantity:</span> <span className="font-medium">{job.quantity} pcs</span></div>
          <div><span className="text-gray-500">Quote Value:</span> <span className="font-medium text-blue-600">₹22,420</span></div>
          <div><span className="text-gray-500">Advance (50%):</span> <span className="font-medium text-orange-600">₹11,210</span></div>
          <div><span className="text-gray-500">Balance:</span> <span className="font-medium">₹11,210 (at dispatch)</span></div>
          <div><span className="text-gray-500">Delivery Date:</span> <span className="font-medium">{new Date(job.dueDate).toLocaleDateString("en-IN")}</span></div>
          <div><span className="text-gray-500">Contact:</span> <span className="font-medium">Mr. Karthik — 9876543213</span></div>
        </div>

        <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t">
          <button
            onClick={() => setAdvanceMessage(fullMessage)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
          >
            <Sparkles size={14} /> Create Advance Follow-up Message
          </button>
          <button
            onClick={() => setAdvanceReceived(true)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
              advanceReceived ? "bg-green-100 text-green-700 cursor-default" : "bg-emerald-600 text-white hover:bg-emerald-700"
            }`}
          >
            <CheckCircle2 size={14} />
            {advanceReceived ? "Advance Marked Received ✓" : "Mark Advance Received"}
          </button>
        </div>
      </div>

      {/* Generated Messages */}
      {advanceMessage && (
        <div className="space-y-4">
          {/* WhatsApp */}
          <div className="bg-white rounded-2xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <MessageSquare size={16} className="text-green-500" /> WhatsApp Message
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopy("wa", waMessage)}
                  className="flex items-center gap-1 text-sm border px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50"
                >
                  {copied === "wa" ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
                </button>
                <button onClick={() => setShowSafety(true)} className="flex items-center gap-1 text-sm bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition">
                  Send
                </button>
              </div>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-green-50 rounded-xl p-4 leading-relaxed border border-green-100 text-xs sm:text-sm">
              {waMessage}
            </pre>
          </div>

          {/* Email */}
          <div className="bg-white rounded-2xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <Mail size={16} className="text-blue-500" /> Email Draft
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopy("email", emailMessage)}
                  className="flex items-center gap-1 text-sm border px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50"
                >
                  {copied === "email" ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
                </button>
                <button onClick={() => setShowSafety(true)} className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition">
                  Send Email
                </button>
              </div>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-blue-50 rounded-xl p-4 leading-relaxed border border-blue-100 text-xs sm:text-sm">
              {emailMessage}
            </pre>
          </div>
        </div>
      )}

      <SafetyModal isOpen={showSafety} onClose={() => setShowSafety(false)} />
    </div>
  );
}
