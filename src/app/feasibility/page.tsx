"use client";

import { useState } from "react";
import { quotes, jobs } from "@/lib/mockData";
import { generateEmailDraft, generateWhatsAppMessage } from "@/lib/aiGenerators";
import StatusBadge from "@/components/StatusBadge";
import SafetyModal from "@/components/SafetyModal";
import ApprovalModal from "@/components/ApprovalModal";
import { Check, Edit2, FileText, Mail, MessageSquare, Send, Sparkles, CheckCircle2 } from "lucide-react";
import clsx from "clsx";

type ApprovalStatus = "Draft" | "Internal Review" | "Approved" | "Sent";

export default function FeasibilityPage() {
  const quote = quotes[0];
  const job = jobs.find((j) => j.id === "JOB-1027")!;
  const [quoteStatus, setQuoteStatus] = useState<ApprovalStatus>("Approved");
  const [showSafety, setShowSafety] = useState(false);
  const [modalContent, setModalContent] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (title: string, content: string) => {
    setModalTitle(title);
    setModalContent(content);
    setModalOpen(true);
  };

  const statusSteps: ApprovalStatus[] = ["Draft", "Internal Review", "Approved", "Sent"];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Feasibility & Quotation</h1>
          <p className="text-gray-500 text-sm mt-0.5">Quote for JOB-1027 — Karthik Industries</p>
        </div>
        <StatusBadge status={quoteStatus} size="md" />
      </div>

      {/* Approval Status */}
      <div className="bg-white rounded-2xl border shadow-sm p-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          {statusSteps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-shrink-0">
              <div
                className={clsx(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold",
                  statusSteps.indexOf(quoteStatus) >= i
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-400"
                )}
              >
                {statusSteps.indexOf(quoteStatus) > i && <Check size={10} />}
                {s}
              </div>
              {i < statusSteps.length - 1 && <span className="text-gray-300">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Quote Document */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold">QUOTATION</h2>
              <p className="text-blue-100 text-sm mt-1">QT-JOB-1027</p>
            </div>
            <div className="text-right text-sm text-blue-100">
              <p className="font-semibold text-white">V Tech Fabricators</p>
              <p>Date: {new Date(quote.createdAt).toLocaleDateString("en-IN")}</p>
              <p>Valid: 15 days</p>
            </div>
          </div>
        </div>

        {/* Customer + Job Info */}
        <div className="grid grid-cols-2 gap-4 p-6 border-b bg-gray-50">
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold tracking-wide mb-2">Bill To</p>
            <p className="font-semibold text-gray-800">{job.customerName}</p>
            <p className="text-sm text-gray-600">Mr. Karthik</p>
            <p className="text-sm text-gray-600">karthik@karthikind.com</p>
            <p className="text-sm text-gray-600">Tiruppur</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold tracking-wide mb-2">Job Details</p>
            <p className="text-sm text-gray-700"><span className="font-medium">Job ID:</span> {job.id}</p>
            <p className="text-sm text-gray-700"><span className="font-medium">Product:</span> {job.product}</p>
            <p className="text-sm text-gray-700"><span className="font-medium">Qty:</span> {job.quantity} pcs</p>
            <p className="text-sm text-gray-700"><span className="font-medium">Delivery:</span> {new Date(job.dueDate).toLocaleDateString("en-IN")}</p>
            <p className="text-sm text-gray-700"><span className="font-medium">Drawing:</span> {job.drawingRef}</p>
          </div>
        </div>

        {/* Line Items */}
        <div className="p-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-3 pr-4">#</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-3">Description</th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase pb-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {quote.lineItems.map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-3 pr-4 text-gray-400 text-xs">{i + 1}</td>
                  <td className="py-3 text-gray-700">{item.description}</td>
                  <td className="py-3 text-right font-medium text-gray-800">₹{item.amount.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="mt-4 border-t pt-4 space-y-2 max-w-xs ml-auto">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>₹{quote.subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>GST @ {quote.gstPercent}%</span>
              <span>₹{quote.gstAmount.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 border-t pt-2">
              <span>Total</span>
              <span className="text-blue-600">₹{quote.total.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {/* Terms */}
          <div className="mt-6 bg-gray-50 rounded-xl p-4 text-xs text-gray-500 space-y-1">
            <p>• 50% advance with PO, balance before dispatch</p>
            <p>• Delivery subject to material availability</p>
            <p>• GST extra as applicable (18% IGST/CGST+SGST)</p>
            <p>• Price valid for 15 days from quote date</p>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex flex-wrap gap-3 border-t pt-4">
          <button
            onClick={() => setQuoteStatus("Internal Review")}
            className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
          >
            <Edit2 size={14} /> Send for Internal Approval
          </button>
          <button
            onClick={() => setQuoteStatus("Approved")}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition"
          >
            <CheckCircle2 size={14} /> Mark as Approved
          </button>
          <button
            onClick={() => openModal("Email Draft — Quote", generateEmailDraft("quote", job))}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
          >
            <Mail size={14} /> Draft Customer Email
          </button>
          <button
            onClick={() => openModal("WhatsApp Message — Quote", generateWhatsAppMessage("advance", job))}
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition"
          >
            <MessageSquare size={14} /> Draft WhatsApp Message
          </button>
          <button
            onClick={() => setShowSafety(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition"
          >
            <Send size={14} /> Send to Customer
          </button>
        </div>
      </div>

      <SafetyModal isOpen={showSafety} onClose={() => setShowSafety(false)} />
      <ApprovalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        content={modalContent}
        initialStatus="Draft"
      />
    </div>
  );
}
