export const STATUS_META = {
  overdue: { label: "Overdue", card: "bg-red-50 border-red-200", badge: "bg-red-500 text-white" },
  "almost due": { label: "Almost Due", card: "bg-amber-50 border-amber-200", badge: "bg-amber-400 text-white" },
  "on-track": { label: "On-Track", card: "bg-green-50 border-green-200", badge: "bg-[#244d40] text-white" },
};

export const TYPE_META = {
  call: { label: "Call", icon: "/icons/call.png" },
  text: { label: "Text", icon: "/icons/text.png" },
  video: { label: "Video", icon: "/icons/video.png" },
};

export function formatDate(value) {
  // Noon time avoids timezone shifts for date-only strings
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
