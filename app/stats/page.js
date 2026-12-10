"use client";
import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useTimeline } from "@/lib/TimelineContext";

const COLORS = { Text: "#7c3aed", Call: "#244d40", Video: "#3aa76d" };

export default function StatsPage() {
  const { entries } = useTimeline();

  const data = useMemo(() => {
    const counts = { Call: 0, Text: 0, Video: 0 };
    entries.forEach((e) => {
      const key = e.type.charAt(0).toUpperCase() + e.type.slice(1);
      if (key in counts) counts[key] += 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [entries]);

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Friendship Analytics</h1>
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h2 className="text-sm font-medium text-slate-600">By Interaction Type</h2>
        {total === 0 ? (
          <p className="py-20 text-center text-sm text-slate-500">No interactions logged yet.</p>
        ) : (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={2} stroke="none">
                  {data.map((d) => (
                    <Cell key={d.name} fill={COLORS[d.name]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
