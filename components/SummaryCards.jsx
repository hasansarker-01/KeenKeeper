export default function SummaryCards({ friends, interactions }) {
  const onTrack = friends.filter((f) => f.status === "on-track").length;
  const needAttention = friends.length - onTrack;
  const items = [
    { label: "Total Friends", value: friends.length },
    { label: "On Track", value: onTrack },
    { label: "Need Attention", value: needAttention },
    { label: "Interactions Logged", value: interactions },
  ];
  return (
    <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-3xl font-bold text-[#244d40]">{item.value}</p>
          <p className="mt-1 text-sm text-slate-500">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
