"use client";

import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-lg transition-all duration-200"
    >
      <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
