"use client";
import { useMemo, useState } from "react";
import { useTimeline } from "@/lib/TimelineContext";
import { TYPE_META, formatDate } from "@/lib/status";

export default function TimelinePage() {
  const { entries } = useTimeline();
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries
      .filter((e) => filter === "all" || e.type === filter)
      .filter((e) => !q || e.friend.toLowerCase().includes(q) || TYPE_META[e.type].label.toLowerCase().includes(q))
      .sort((a, b) => {
        const diff = new Date(a.date) - new Date(b.date);
        return sort === "newest" ? -diff : diff;
      });
  }, [entries, filter, sort, search]);

  const fieldClass =
    "rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#244d40]/30";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Timeline</h1>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className={fieldClass} aria-label="Filter timeline">
          <option value="all">All interactions</option>
          <option value="call">Call</option>
          <option value="text">Text</option>
          <option value="video">Video</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className={fieldClass} aria-label="Sort timeline">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or type"
          className={`${fieldClass} flex-1`}
        />
      </div>

      <ul className="mt-6 flex flex-col gap-3">
        {visible.map((entry) => {
          const meta = TYPE_META[entry.type];
          return (
            <li key={entry.id} className="flex items-center gap-4 rounded-lg bg-white px-5 py-4 shadow-sm ring-1 ring-slate-100">
              <img src={meta.icon} alt={meta.label} className="h-6 w-6" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {meta.label} <span className="font-normal text-slate-500">with {entry.friend}</span>
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{formatDate(entry.date)}</p>
              </div>
            </li>
          );
        })}
        {visible.length === 0 && <li className="py-12 text-center text-sm text-slate-500">No timeline entries match your filters.</li>}
      </ul>
    </div>
  );
}
