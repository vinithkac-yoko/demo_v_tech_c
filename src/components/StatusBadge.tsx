"use client";

import clsx from "clsx";

type StatusType = string;

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  "New": { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
  "New Lead": { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
  "Pending": { bg: "bg-yellow-100", text: "text-yellow-800", dot: "bg-yellow-500" },
  "Quote Pending": { bg: "bg-yellow-100", text: "text-yellow-800", dot: "bg-yellow-500" },
  "Approved": { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
  "Quote Approved": { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
  "Delayed": { bg: "bg-red-100", text: "text-red-800", dot: "bg-red-500" },
  "At Risk": { bg: "bg-orange-100", text: "text-orange-800", dot: "bg-orange-500" },
  "Ready": { bg: "bg-emerald-100", text: "text-emerald-800", dot: "bg-emerald-500" },
  "Completed": { bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-500" },
  "Shortage": { bg: "bg-red-100", text: "text-red-800", dot: "bg-red-500" },
  "Material Shortage": { bg: "bg-red-100", text: "text-red-800", dot: "bg-red-500" },
  "On Track": { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
  "Waiting": { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" },
  "Available": { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
  "Ordered": { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
  "Received": { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
  "Draft": { bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-400" },
  "Internal Review": { bg: "bg-purple-100", text: "text-purple-800", dot: "bg-purple-500" },
  "Sent": { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
  "Dispatch Ready": { bg: "bg-emerald-100", text: "text-emerald-800", dot: "bg-emerald-500" },
  "Sheet Laser": { bg: "bg-cyan-100", text: "text-cyan-800", dot: "bg-cyan-500" },
  "Bending": { bg: "bg-indigo-100", text: "text-indigo-800", dot: "bg-indigo-500" },
  "Fabrication": { bg: "bg-violet-100", text: "text-violet-800", dot: "bg-violet-500" },
  "Powder Coating": { bg: "bg-pink-100", text: "text-pink-800", dot: "bg-pink-500" },
  "Packing": { bg: "bg-teal-100", text: "text-teal-800", dot: "bg-teal-500" },
};

export default function StatusBadge({ status, size = "sm" }: { status: StatusType; size?: "xs" | "sm" | "md" }) {
  const config = statusConfig[status] ?? { bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-400" };
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 font-medium rounded-full",
        config.bg,
        config.text,
        size === "xs" && "px-2 py-0.5 text-xs",
        size === "sm" && "px-2.5 py-1 text-xs",
        size === "md" && "px-3 py-1.5 text-sm"
      )}
    >
      <span className={clsx("w-1.5 h-1.5 rounded-full", config.dot)} />
      {status}
    </span>
  );
}
