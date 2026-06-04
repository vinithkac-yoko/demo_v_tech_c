"use client";

import { useState } from "react";
import { pilotQuestions } from "@/lib/mockData";
import { CheckSquare, Square, CheckCircle2, AlertCircle } from "lucide-react";

export default function PilotApprovalPage() {
  const [questions, setQuestions] = useState(
    pilotQuestions.map((q) => ({ ...q, checked: false, notes: "" }))
  );
  const [approved, setApproved] = useState(false);

  const allChecked = questions.every((q) => q.checked);
  const checkedCount = questions.filter((q) => q.checked).length;

  const toggleQuestion = (id: number) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, checked: !q.checked } : q))
    );
  };

  const updateNotes = (id: number, notes: string) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, notes } : q))
    );
  };

  const handleApprove = () => {
    if (allChecked) setApproved(true);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pilot Approval Checklist</h1>
          <p className="text-gray-500 text-sm mt-0.5">Phase 1 pilot sign-off for Fabrication Workflow AI Assistant</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">{checkedCount}/{questions.length}</div>
          <div className="text-xs text-gray-500">Verified</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-2xl border shadow-sm p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Checklist Progress</span>
          <span className="text-sm font-bold text-blue-600">{Math.round((checkedCount / questions.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${(checkedCount / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-3">
        {questions.map((q) => (
          <div
            key={q.id}
            className={`bg-white rounded-2xl border shadow-sm p-4 transition-all ${
              q.checked ? "border-green-200 bg-green-50" : "border-gray-200"
            }`}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => toggleQuestion(q.id)}
                className={`mt-0.5 flex-shrink-0 transition ${q.checked ? "text-green-600" : "text-gray-300 hover:text-gray-500"}`}
              >
                {q.checked ? <CheckSquare size={22} /> : <Square size={22} />}
              </button>
              <div className="flex-1">
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold text-gray-400 mt-0.5 flex-shrink-0">Q{q.id}</span>
                  <p className={`text-sm leading-relaxed font-medium ${q.checked ? "text-green-800" : "text-gray-700"}`}>
                    {q.question}
                  </p>
                </div>
                <div className="mt-2 ml-5">
                  <textarea
                    value={q.notes}
                    onChange={(e) => updateNotes(q.id, e.target.value)}
                    placeholder="Add verification notes (optional)..."
                    rows={1}
                    className={`w-full text-xs rounded-lg px-3 py-2 border resize-none focus:outline-none focus:ring-1 focus:ring-blue-300 ${
                      q.checked
                        ? "bg-white border-green-200 text-green-700 placeholder-green-300"
                        : "bg-gray-50 border-gray-200 text-gray-600 placeholder-gray-300"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Approval CTA */}
      {approved ? (
        <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-6 text-center">
          <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-green-800 mb-1">Phase 1 Pilot Approved! 🎉</h2>
          <p className="text-green-700 text-sm">
            All {questions.length} checklist items verified. The Fabrication Workflow AI Assistant is approved for Phase 1 live deployment.
          </p>
          <div className="mt-4 bg-white rounded-xl p-3 text-xs text-gray-500">
            Approved by: Demo User | {new Date().toLocaleString("en-IN")}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          {!allChecked && (
            <div className="flex items-start gap-3 mb-4 bg-amber-50 rounded-xl p-3 border border-amber-200">
              <AlertCircle size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-700">
                Please verify all {questions.length} checklist items before approving.{" "}
                <strong>{questions.length - checkedCount} item(s)</strong> remaining.
              </p>
            </div>
          )}
          {allChecked && (
            <div className="flex items-start gap-3 mb-4 bg-green-50 rounded-xl p-3 border border-green-200">
              <CheckCircle2 size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-700">
                All checklist items verified! Ready to approve Phase 1 pilot.
              </p>
            </div>
          )}
          <button
            onClick={handleApprove}
            disabled={!allChecked}
            className={`w-full py-4 rounded-xl text-base font-bold transition-all ${
              allChecked
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:-translate-y-0.5"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {allChecked ? "✅ Approve Phase 1 Pilot" : `Complete all checks to approve (${checkedCount}/${questions.length})`}
          </button>
        </div>
      )}
    </div>
  );
}
