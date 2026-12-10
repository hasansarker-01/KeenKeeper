"use client";
import { useEffect, useState } from "react";

// Loads friends.json from /public, with a short delay so the loader is visible
export default function useFriends() {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 900));
        const res = await fetch("/friends.json");
        if (!res.ok) throw new Error("Failed to load friends");
        const data = await res.json();
        if (active) setFriends(data);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return { friends, loading, error };
}
