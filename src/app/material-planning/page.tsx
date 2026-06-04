"use client";

import { useState } from "react";
import { materials, jobs } from "@/lib/mockData";
import { generatePurchaseRequest } from "@/lib/aiGenerators";
import StatusBadge from "@/components/StatusBadge";
import { Sparkles, Copy, Check, CheckCircle2, Package, AlertTriangle } from "lucide-react";
import { Material } from "@/lib/types";

export default function MaterialPlanningPage() {
  const [purchaseRequests, setPurchaseRequests] = useState<Record<string, string>>({});
  const [materialStatuses, setMaterialStatuses] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const getJob = (jobId: string) => jobs.find((j) => j.id === jobId)!;

  const handleGeneratePR = (mat: Material) => {
    const job = getJob(mat.jobId);
    const pr = generatePurchaseRequest(mat, job);
    setPurchaseRequests((prev) => ({ ...prev, [mat.id]: pr }));
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleMarkOrdered = (matId: string) => {
    setMaterialStatuses((prev) => ({ ...prev, [matId]: "Ordered" }));
  };

  const handleMarkReceived = (matId: string) => {
    setMaterialStatuses((prev) => ({ ...prev, [matId]: "Received" }));
  };

  const shortages = materials.filter((m) => m.status === "Shortage");
  const available = materials.filter((m) => m.status !== "Shortage");

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Material Planning</h1>
          <p className="text-gray-500 text-sm mt-0.5">Monitor material availability and manage purchase requests</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-50 rounded-2xl border border-green-100 p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{available.length}</div>
          <div className="text-xs text-gray-500 mt-1">Available</div>
        </div>
        <div className="bg-red-50 rounded-2xl border border-red-100 p-4 text-center">
          <div className="text-2xl font-bold text-red-600">{shortages.length}</div>
          <div className="text-xs text-gray-500 mt-1">Shortages</div>
        </div>
        <div className="bg-blue-50 rounded-2xl border border-blue-100 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{materials.length}</div>
          <div className="text-xs text-gray-500 mt-1">Total Items</div>
        </div>
      </div>

      {/* Alert for shortages */}
      {shortages.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-800 text-sm">{shortages.length} Material Shortage(s) Detected</p>
            <p className="text-red-600 text-sm mt-1">
              {shortages.map((m) => m.name).join(", ")} — Purchase requests should be raised immediately.
            </p>
          </div>
        </div>
      )}

      {/* Materials Table */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b flex items-center gap-2">
          <Package size={18} className="text-blue-500" />
          <h2 className="font-bold text-gray-800">Material Inventory</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Material</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Specification</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Required</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Available</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Job</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((mat) => {
                const currentStatus = materialStatuses[mat.id] ?? mat.status;
                const isShortage = mat.status === "Shortage" && currentStatus !== "Ordered" && currentStatus !== "Received";
                return (
                  <tr key={mat.id} className={`border-b last:border-0 ${isShortage ? "bg-red-50" : ""}`}>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-800">{mat.name}</p>
                      <p className="text-xs text-gray-400">{mat.id}</p>
                    </td>
                    <td className="px-4 py-4 text-gray-600 text-xs max-w-[180px]">{mat.specification}</td>
                    <td className="px-4 py-4 text-center font-medium text-gray-700">{mat.required} {mat.unit}</td>
                    <td className="px-4 py-4 text-center">
                      <span className={`font-bold ${mat.available < mat.required ? "text-red-600" : "text-green-600"}`}>
                        {mat.available} {mat.unit}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <StatusBadge status={currentStatus} size="xs" />
                    </td>
                    <td className="px-4 py-4 text-gray-600 text-xs">{mat.jobId}</td>
                    <td className="px-6 py-4 text-center">
                      {isShortage && (
                        <button
                          onClick={() => handleGeneratePR(mat)}
                          className="flex items-center gap-1 bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-700 transition mx-auto"
                        >
                          <Sparkles size={11} /> Create PR
                        </button>
                      )}
                      {currentStatus === "Ordered" && (
                        <button
                          onClick={() => handleMarkReceived(mat.id)}
                          className="text-xs text-green-700 border border-green-300 px-3 py-1.5 rounded-lg hover:bg-green-50 transition"
                        >
                          Mark Received
                        </button>
                      )}
                      {currentStatus === "Received" && (
                        <span className="text-xs text-green-600 font-medium flex items-center gap-1 justify-center">
                          <CheckCircle2 size={12} /> Received
                        </span>
                      )}
                      {currentStatus === "Available" && (
                        <span className="text-xs text-green-600 font-medium flex items-center gap-1 justify-center">
                          <CheckCircle2 size={12} /> In Stock
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generated Purchase Requests */}
      {Object.entries(purchaseRequests).map(([matId, pr]) => {
        const mat = materials.find((m) => m.id === matId)!;
        const currentStatus = materialStatuses[matId] ?? "Draft";
        return (
          <div key={matId} className="bg-white rounded-2xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <Sparkles size={16} className="text-blue-500" />
                Purchase Request — {mat.name}
              </h2>
              <StatusBadge status={currentStatus === "Draft" ? "Draft" : currentStatus === "Ordered" ? "Ordered" : "Approved"} size="xs" />
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono bg-gray-50 rounded-xl p-4 leading-relaxed border text-xs">
              {pr}
            </pre>
            <div className="flex flex-wrap gap-3 mt-4">
              <button
                onClick={() => setPurchaseRequests((p) => ({ ...p, [matId]: pr }))}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition"
              >
                <CheckCircle2 size={13} /> Approve Purchase Request
              </button>
              <button
                onClick={() => handleCopy(matId, pr)}
                className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
              >
                {copied === matId ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy to Email</>}
              </button>
              <button
                onClick={() => handleMarkOrdered(matId)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
              >
                Mark Material Ordered
              </button>
              <button
                onClick={() => handleMarkReceived(matId)}
                className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition"
              >
                Mark Material Received
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
