"use client";

import { useState } from "react";
import { jobs } from "@/lib/mockData";
import {
  generateOwnerReport,
  generateDispatchSummary,
  generateAdvanceFollowup,
  explainDelay,
  generateFeasibilityChecklist,
  generateJobCard,
  generatePurchaseRequest,
  generateWhatsAppMessage,
} from "@/lib/aiGenerators";
import { materials } from "@/lib/mockData";
import { Bot, Sparkles, Copy, Check, Download } from "lucide-react";

const promptButtons = [
  {
    id: "owner-report",
    label: "📊 Generate today's owner report",
    category: "Reports",
  },
  {
    id: "dispatch-summary",
    label: "🚚 What's ready for dispatch today?",
    category: "Dispatch",
  },
  {
    id: "advance-followup",
    label: "💰 Draft advance payment follow-up for JOB-1027",
    category: "Sales",
  },
  {
    id: "explain-delay",
    label: "⚠️ Why is JOB-1022 delayed?",
    category: "Production",
  },
  {
    id: "feasibility",
    label: "🔍 Generate feasibility checklist for JOB-1027",
    category: "Engineering",
  },
  {
    id: "job-card",
    label: "📋 Generate job card for JOB-1027",
    category: "Engineering",
  },
  {
    id: "purchase-request",
    label: "📦 Create purchase request for material shortage",
    category: "Purchase",
  },
  {
    id: "whatsapp-delay",
    label: "📱 Draft WhatsApp message for JOB-1022 delay",
    category: "Sales",
  },
];

function getResponse(promptId: string): string {
  const job1027 = jobs.find((j) => j.id === "JOB-1027")!;
  const job1022 = jobs.find((j) => j.id === "JOB-1022")!;
  const mat005 = materials.find((m) => m.id === "MAT-005")!;

  switch (promptId) {
    case "owner-report": return generateOwnerReport();
    case "dispatch-summary": return generateDispatchSummary();
    case "advance-followup": return generateAdvanceFollowup(job1027);
    case "explain-delay": return explainDelay(job1022);
    case "feasibility": return generateFeasibilityChecklist(job1027);
    case "job-card": return generateJobCard(job1027);
    case "purchase-request": return generatePurchaseRequest(mat005, job1022);
    case "whatsapp-delay": return generateWhatsAppMessage("delay", job1022);
    default: return "Response not available.";
  }
}

export default function AIAssistantPage() {
  const [activePrompt, setActivePrompt] = useState<string | null>(null);
  const [response, setResponse] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const handlePrompt = (promptId: string) => {
    setActivePrompt(promptId);
    setResponse(getResponse(promptId));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([response], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AI_Response_${activePrompt}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeLabel = promptButtons.find((p) => p.id === activePrompt)?.label;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Assistant</h1>
          <p className="text-gray-500 text-sm">Template-based AI responses for fabrication operations</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Prompt Panel */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
            <p className="text-sm font-semibold text-blue-800 mb-1 flex items-center gap-2">
              <Sparkles size={14} /> Quick Prompts
            </p>
            <p className="text-xs text-blue-600">Click any prompt to get an instant AI-generated response</p>
          </div>

          <div className="space-y-2">
            {promptButtons.map((prompt) => (
              <button
                key={prompt.id}
                onClick={() => handlePrompt(prompt.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition border ${
                  activePrompt === prompt.id
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-blue-50 hover:border-blue-200"
                }`}
              >
                <p className="font-medium leading-snug">{prompt.label}</p>
                <p className={`text-xs mt-1 ${activePrompt === prompt.id ? "text-blue-200" : "text-gray-400"}`}>
                  {prompt.category}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Response Panel */}
        <div className="lg:col-span-3">
          {!response ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                <Bot size={28} className="text-blue-400" />
              </div>
              <h3 className="font-semibold text-gray-600 mb-1">Select a prompt to get started</h3>
              <p className="text-sm text-gray-400 max-w-xs">
                Choose any quick prompt from the left panel to see AI-generated responses for your fabrication operations.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border shadow-sm flex flex-col h-full">
              <div className="px-5 py-4 border-b flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 mb-0.5">AI Response</p>
                  <p className="text-sm font-semibold text-gray-800 truncate">{activeLabel}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs border border-gray-200 px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50 transition"
                  >
                    {copied ? <><Check size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-1 text-xs border border-gray-200 px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50 transition"
                  >
                    <Download size={11} /> Download
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono leading-relaxed text-xs sm:text-sm">
                  {response}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
