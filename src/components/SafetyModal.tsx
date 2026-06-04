"use client";

import { X, ShieldAlert } from "lucide-react";

interface SafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SafetyModal({ isOpen, onClose }: SafetyModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X size={20} />
        </button>
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
            <ShieldAlert className="text-amber-500" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Sandbox Mode Active</h2>
            <p className="text-gray-600 leading-relaxed">
              This is a <strong>sandbox demo</strong>. In the live version, this action will require
              approval and use the official email/WhatsApp API with audit logging.
            </p>
            <p className="mt-3 text-sm text-amber-600 font-medium bg-amber-50 rounded-lg p-3">
              No real messages have been sent. No data has been changed.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-full bg-gray-800 text-white rounded-xl py-3 font-semibold hover:bg-gray-900 transition"
          >
            Got it, continue in demo
          </button>
        </div>
      </div>
    </div>
  );
}
