"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "keenkeeper-timeline";

const seedEntries = [
  { id: "seed-1", type: "video", friend: "Ryan O'Brien", date: "2026-02-24T12:00:00" },
  { id: "seed-2", type: "video", friend: "Marcus Johnson", date: "2026-03-06T12:00:00" },
  { id: "seed-3", type: "call", friend: "Sarah Chen", date: "2026-03-11T12:00:00" },
  { id: "seed-4", type: "call", friend: "Lisa Nakamura", date: "2026-03-11T12:00:00" },
  { id: "seed-5", type: "text", friend: "Olivia Martinez", date: "2026-03-13T12:00:00" },
  { id: "seed-6", type: "call", friend: "Marcus Johnson", date: "2026-03-19T12:00:00" },
  { id: "seed-7", type: "video", friend: "Aisha Patel", date: "2026-03-23T12:00:00" },
  { id: "seed-8", type: "text", friend: "Sarah Chen", date: "2026-03-28T12:00:00" },
  { id: "seed-9", type: "call", friend: "Tom Baker", date: "2026-03-29T12:00:00" },
];

const TimelineContext = createContext(null);

export function TimelineProvider({ children }) {
  const [entries, setEntries] = useState(seedEntries);
  const [hydrated, setHydrated] = useState(false);

  // Restore saved timeline after mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setEntries(JSON.parse(saved));
    } catch {
      /* ignore malformed storage */
    }
    setHydrated(true);
  }, []);

  // Persist changes
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries, hydrated]);

  const addEntry = useCallback((type, friend) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      type,
      friend,
      date: new Date().toISOString(),
    };
    setEntries((prev) => [entry, ...prev]);
  }, []);

  return <TimelineContext.Provider value={{ entries, addEntry }}>{children}</TimelineContext.Provider>;
}

export function useTimeline() {
  return useContext(TimelineContext);
}
