import Link from "next/link";
import { STATUS_META } from "@/lib/status";

export default function FriendCard({ friend }) {
  const status = STATUS_META[friend.status];
  return (
    <Link
      href={`/friends/${friend.id}`}
      className={`flex flex-col items-center rounded-xl border p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md ${status.card}`}
    >
      <img src={friend.picture} alt={friend.name} className="h-20 w-20 rounded-full object-cover ring-4 ring-white" />
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{friend.name}</h3>
      <p className="mt-1 text-xs text-slate-500">{friend.days_since_contact}d ago</p>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
        {friend.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-slate-600 ring-1 ring-slate-200">
            {tag}
          </span>
        ))}
      </div>
      <span className={`mt-4 rounded-full px-3 py-1 text-xs font-semibold ${status.badge}`}>{status.label}</span>
    </Link>
  );
}
