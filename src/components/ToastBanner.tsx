"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed inset-x-4 bottom-20 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 rounded-2xl border-2 border-[#111827] bg-[#FFB800] px-4 py-3 text-xs font-bold text-[#111827] shadow-[4px_4px_0px_#111827]"
    >
      <Sparkles className="h-4 w-4 shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}
