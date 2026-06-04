"use client";

export default function SandboxBanner() {
  return (
    <div className="bg-gradient-to-r from-amber-400 to-orange-400 text-white text-sm font-medium px-4 py-2 flex items-center justify-center gap-2 shadow-sm">
      <span className="text-lg">🧪</span>
      <span>
        <strong>Sandbox Demo:</strong> No live data will be changed and no real messages will be sent.
      </span>
    </div>
  );
}
