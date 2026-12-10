"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import useFriends from "@/lib/useFriends";
import { useTimeline } from "@/lib/TimelineContext";
import { useToast } from "@/lib/ToastContext";
import { STATUS_META, TYPE_META, formatDate } from "@/lib/status";
import Loader from "@/components/Loader";

export default function FriendDetailsPage() {
  const { id } = useParams();
  const { friends, loading, error } = useFriends();
  const { addEntry } = useTimeline();
  const { showToast } = useToast();

  if (loading) return <Loader text="Loading friend details..." />;
  if (error) return <p className="py-20 text-center text-red-600">Could not load friend details.</p>;

  const friend = friends.find((f) => String(f.id) === String(id));
  if (!friend) {
    return (
      <div className="py-24 text-center">
        <p className="text-slate-600">We could not find this friend.</p>
        <Link href="/" className="mt-4 inline-block text-sm font-semibold text-[#244d40] hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const status = STATUS_META[friend.status];

  const handleCheckIn = (type) => {
    addEntry(type, friend.name);
    showToast(`${TYPE_META[type].label} with ${friend.name} added to your timeline`);
  };

  const actionBtn =
    "flex w-full items-center justify-center gap-2 rounded-md border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="flex flex-col gap-3">
          <div className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-100">
            <img src={friend.picture} alt={friend.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
            <h1 className="mt-4 text-xl font-semibold text-slate-900">{friend.name}</h1>
            <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${status.badge}`}>{status.label}</span>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              {friend.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-[#244d40]">
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm italic text-slate-500">&ldquo;{friend.bio}&rdquo;</p>
            <p className="mt-3 text-xs text-slate-400">
              Email: <span className="text-slate-600">{friend.email}</span>
            </p>
          </div>
          <button type="button" className={actionBtn}>⏰ Snooze 2 Weeks</button>
          <button type="button" className={actionBtn}>📦 Archive</button>
          <button type="button" className={`${actionBtn} text-red-600 hover:bg-red-50`}>🗑️ Delete</button>
        </aside>

        <section className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "Days Since Contact", value: friend.days_since_contact },
              { label: "Goal (Days)", value: friend.goal },
              { label: "Next Due", value: formatDate(friend.next_due_date) },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-100">
                <p className="text-2xl font-bold text-[#244d40]">{item.value}</p>
                <p className="mt-1 text-sm text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <div>
              <h2 className="font-semibold text-slate-900">Relationship Goal</h2>
              <p className="mt-1 text-sm text-slate-600">
                Connect every <span className="font-bold">{friend.goal} days</span>
              </p>
            </div>
            <button type="button" className="rounded-md border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Edit
            </button>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <h2 className="mb-4 font-semibold text-slate-900">Quick Check-in</h2>
            <div className="grid grid-cols-3 gap-3">
              {Object.entries(TYPE_META).map(([type, meta]) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleCheckIn(type)}
                  className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 py-5 text-sm font-medium text-slate-700 transition hover:border-[#244d40] hover:bg-green-50"
                >
                  <img src={meta.icon} alt="" className="h-6 w-6" />
                  {meta.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
