"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Users, ClipboardCheck, FileText, Package,
  CreditCard, Kanban, Bot, BarChart3, CheckSquare, Menu, X,
  Factory, Truck
} from "lucide-react";
import clsx from "clsx";
import SandboxBanner from "./SandboxBanner";
import DemoWalkthrough from "./DemoWalkthrough";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/feasibility", label: "Feasibility & Quote", icon: ClipboardCheck },
  { href: "/po-advance", label: "PO & Advance", icon: CreditCard },
  { href: "/material-planning", label: "Material Planning", icon: Package },
  { href: "/job-cards", label: "Job Cards", icon: FileText },
  { href: "/production-board", label: "Production Board", icon: Kanban },
  { href: "/ai-assistant", label: "AI Assistant", icon: Bot },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/pilot-approval", label: "Pilot Approval", icon: CheckSquare },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (pathname === "/") return <>{children}</>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SandboxBanner />
      <div className="flex flex-1 overflow-hidden">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={clsx(
            "fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Logo */}
          <div className="px-4 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Factory size={18} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm leading-tight">V Tech Fabricators</p>
                <p className="text-xs text-blue-600 font-medium">AI Workflow Assistant</p>
              </div>
            </div>
            <div className="mt-2 px-2 py-1 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-700 font-medium text-center">
              Sandbox Demo
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setSidebarOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  <Icon size={17} />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom */}
          <div className="p-3 border-t border-gray-100">
            <Link
              href="/"
              className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-600 transition px-3 py-2"
            >
              <Truck size={13} />
              Switch Role
            </Link>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Mobile header */}
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-600 hover:text-gray-900 transition"
            >
              <Menu size={22} />
            </button>
            <span className="font-semibold text-gray-800">Fabrication Workflow AI</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 lg:p-6">
            {children}
          </div>
        </main>
      </div>

      <DemoWalkthrough />
    </div>
  );
}
