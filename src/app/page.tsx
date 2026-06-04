"use client";

import { useRouter } from "next/navigation";
import { Factory, User, ShoppingCart, Settings, Package, Wrench, Truck } from "lucide-react";
import SandboxBanner from "@/components/SandboxBanner";
import DemoWalkthrough from "@/components/DemoWalkthrough";

const roles = [
  {
    id: "Owner",
    icon: User,
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50 border-blue-200",
    description: "Full dashboard view with daily reports, KPIs, job status, delay alerts, and financial overview.",
  },
  {
    id: "Sales",
    icon: ShoppingCart,
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50 border-green-200",
    description: "Lead management, quote generation, customer communications, and PO tracking.",
  },
  {
    id: "Engineering",
    icon: Settings,
    color: "from-purple-500 to-violet-600",
    bg: "bg-purple-50 border-purple-200",
    description: "Feasibility checklists, technical review, job card creation, and process route management.",
  },
  {
    id: "Purchase",
    icon: Package,
    color: "from-orange-500 to-amber-600",
    bg: "bg-orange-50 border-orange-200",
    description: "Material planning, shortage alerts, purchase request generation, and supplier coordination.",
  },
  {
    id: "Production Supervisor",
    icon: Wrench,
    color: "from-red-500 to-rose-600",
    bg: "bg-red-50 border-red-200",
    description: "Kanban production board, stage updates, job card access, and production summaries.",
  },
  {
    id: "Dispatch",
    icon: Truck,
    color: "from-teal-500 to-cyan-600",
    bg: "bg-teal-50 border-teal-200",
    description: "Dispatch-ready jobs, delivery challan, logistics coordination, and daily dispatch summary.",
  },
];

export default function HomePage() {
  const router = useRouter();

  const handleSelectRole = (roleId: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedRole", roleId);
    }
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      <SandboxBanner />
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Factory size={28} className="text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Fabrication Workflow AI Assistant
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            AI-powered operations for metal fabrication manufacturing
          </p>
          <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-sm font-medium px-4 py-1.5 rounded-full">
            🧪 Sandbox Demo — V Tech Fabricators
          </div>
        </div>

        {/* Role selection */}
        <div className="w-full max-w-4xl">
          <h2 className="text-center text-gray-600 font-semibold mb-5 text-lg">Select Your Role to Continue</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => handleSelectRole(role.id)}
                  className={`text-left p-5 rounded-2xl border-2 ${role.bg} hover:shadow-md transition-all hover:-translate-y-0.5 group`}
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${role.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-1">{role.id}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{role.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-xs text-gray-400">
          Click any role to enter the demo. No login required.
        </p>
      </div>
      <DemoWalkthrough />
    </div>
  );
}
