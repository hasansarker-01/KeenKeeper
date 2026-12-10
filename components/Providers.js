"use client";
import { TimelineProvider } from "@/lib/TimelineContext";
import { ToastProvider } from "@/lib/ToastContext";

export default function Providers({ children }) {
  return (
    <TimelineProvider>
      <ToastProvider>{children}</ToastProvider>
    </TimelineProvider>
  );
}
