"use client";

import { useState } from "react";
import { X, Check, Edit2, Copy, Download, CheckCircle2, ChevronRight } from "lucide-react";
import clsx from "clsx";

type ApprovalStatus = "Draft" | "Internal Review" | "Approved" | "Sent" | "Completed";

interface ApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  initialStatus?: ApprovalStatus;
}

const statusOrder: ApprovalStatus[] = ["Draft", "Internal Review", "Approved", "Sent", "Completed"];

export default function ApprovalModal({ isOpen, onClose, title, content, initialStatus = "Draft" }: ApprovalModalProps) {
  const [status, setStatus] = useState<ApprovalStatus>(initialStatus);
  const [copied, setCopied] = useState(false);
  const [editNote, setEditNote] = useState("");
  const [showEditInput, setShowEditInput] = useState(false);

  if (!isOpen) return null;

  const statusIndex = statusOrder.indexOf(status);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/\s+/g, "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const advance = () => {
    const next = statusOrder[statusIndex + 1];
    if (next) setStatus(next);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-bold text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
            <X size={20} />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center gap-1 overflow-x-auto">
            {statusOrder.map((s, i) => (
              <div key={s} className="flex items-center gap-1 flex-shrink-0">
                <div
                  className={clsx(
                    "flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium",
                    i < statusIndex && "bg-green-100 text-green-700",
                    i === statusIndex && "bg-blue-100 text-blue-700 ring-2 ring-blue-300",
                    i > statusIndex && "bg-gray-100 text-gray-400"
                  )}
                >
                  {i < statusIndex && <Check size={10} />}
                  {s}
                </div>
                {i < statusOrder.length - 1 && (
                  <ChevronRight size={12} className="text-gray-300 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-3">
          <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono bg-gray-50 rounded-xl p-4 leading-relaxed border">
            {content}
          </pre>
        </div>

        {/* Edit note input */}
        {showEditInput && (
          <div className="px-6 py-2">
            <textarea
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              placeholder="Add edit request notes..."
              className="w-full border rounded-lg p-3 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
              rows={2}
            />
          </div>
        )}

        {/* Actions */}
        <div className="px-6 py-4 border-t flex flex-wrap gap-2">
          {status !== "Completed" && (
            <button
              onClick={advance}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
            >
              <CheckCircle2 size={14} />
              {status === "Draft" && "Send for Internal Review"}
              {status === "Internal Review" && "Approve"}
              {status === "Approved" && "Mark as Sent"}
              {status === "Sent" && "Mark Complete"}
            </button>
          )}
          {status === "Completed" && (
            <span className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold">
              <Check size={14} /> Completed
            </span>
          )}
          <button
            onClick={() => setShowEditInput(!showEditInput)}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
          >
            <Edit2 size={14} />
            Request Edit
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
          >
            <Copy size={14} />
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
          >
            <Download size={14} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
