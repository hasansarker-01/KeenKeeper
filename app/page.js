"use client";
import useFriends from "@/lib/useFriends";
import { useTimeline } from "@/lib/TimelineContext";
import Loader from "@/components/Loader";
import SummaryCards from "@/components/SummaryCards";
import FriendCard from "@/components/FriendCard";

export default function HomePage() {
  const { friends, loading, error } = useFriends();
  const { entries } = useTimeline();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">Friends to keep close in your life</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-500 sm:text-base">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <button
          type="button"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#244d40] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1c3c32]"
        >
          <span className="text-base leading-none">+</span> Add a Friend
        </button>
      </section>

      {loading && <Loader />}
      {error && <p className="py-20 text-center text-red-600">Could not load friends. Please refresh the page.</p>}

      {!loading && !error && (
        <>
          <SummaryCards friends={friends} interactions={entries.length} />
          <section className="mt-14">
            <h2 className="mb-5 text-xl font-semibold text-slate-900">Your Friends</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {friends.map((friend) => (
                <FriendCard key={friend.id} friend={friend} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
