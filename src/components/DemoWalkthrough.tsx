"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import clsx from "clsx";

const steps = [
  { id: 1, title: "Role Selection", description: "Select your role (Owner, Sales, Engineering, etc.) to see a tailored view of the system.", path: "/" },
  { id: 2, title: "Dashboard Overview", description: "See all 8 jobs, KPI cards, and the visual workflow pipeline at a glance.", path: "/dashboard" },
  { id: 3, title: "New Lead Capture", description: "Fill in the lead form for JOB-1027 from Karthik Industries and generate a feasibility checklist.", path: "/leads" },
  { id: 4, title: "Feasibility & Quotation", description: "View the AI-generated quote for JOB-1027 with full cost breakdown (₹22,420) and send for approval.", path: "/feasibility" },
  { id: 5, title: "PO & Advance Follow-up", description: "After quote approval, generate the advance payment follow-up message for WhatsApp and email.", path: "/po-advance" },
  { id: 6, title: "Material Planning", description: "Check material availability table. See shortages and generate purchase requests automatically.", path: "/material-planning" },
  { id: 7, title: "Job Card Generation", description: "Generate the full job card for JOB-1027 with process route, quality checkpoints, and special notes.", path: "/job-cards" },
  { id: 8, title: "Production Kanban Board", description: "View all jobs in their production stages. Move jobs forward and capture stage updates.", path: "/production-board" },
  { id: 9, title: "AI Assistant", description: "Ask pre-built prompts like 'Generate today's owner report' and see formatted AI responses.", path: "/ai-assistant" },
  { id: 10, title: "Reports", description: "View pre-generated Owner Report, Dispatch Summary, and Material Shortage reports.", path: "/reports" },
  { id: 11, title: "Pilot Approval", description: "Review the 10-question pilot approval checklist and formally approve Phase 1.", path: "/pilot-approval" },
];

export default function DemoWalkthrough() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const step = steps[currentStep];

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 rounded-full shadow-xl flex items-center gap-2 font-semibold text-sm hover:shadow-2xl hover:scale-105 transition-all"
      >
        <PlayCircle size={18} />
        Demo Mode
      </button>

      {/* Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-2xl text-white">
              <div>
                <h2 className="font-bold text-lg">Demo Walkthrough</h2>
                <p className="text-blue-100 text-sm">Step {currentStep + 1} of {steps.length}</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition">
                <X size={20} />
              </button>
            </div>

            {/* Steps list */}
            <div className="px-6 py-4 max-h-64 overflow-y-auto">
              <div className="space-y-1">
                {steps.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentStep(i)}
                    className={clsx(
                      "w-full text-left px-3 py-2 rounded-lg text-sm transition flex items-center gap-3",
                      i === currentStep && "bg-blue-50 text-blue-700 font-semibold",
                      i < currentStep && "text-green-700",
                      i > currentStep && "text-gray-500 hover:bg-gray-50"
                    )}
                  >
                    <span
                      className={clsx(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
                        i === currentStep && "bg-blue-600 text-white",
                        i < currentStep && "bg-green-500 text-white",
                        i > currentStep && "bg-gray-200 text-gray-600"
                      )}
                    >
                      {i < currentStep ? "✓" : s.id}
                    </span>
                    {s.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Current step detail */}
            <div className="mx-6 mb-4 bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h3 className="font-semibold text-blue-800 mb-1">{step.title}</h3>
              <p className="text-sm text-blue-700">{step.description}</p>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3 px-6 pb-6">
              <button
                disabled={currentStep === 0}
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft size={14} /> Previous
              </button>
              <button
                onClick={() => {
                  router.push(step.path);
                  setIsOpen(false);
                }}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition text-center"
              >
                Go to: {step.title}
              </button>
              <button
                disabled={currentStep === steps.length - 1}
                onClick={() => setCurrentStep(currentStep + 1)}
                className="flex items-center gap-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
