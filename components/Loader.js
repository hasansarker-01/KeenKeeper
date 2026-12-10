export default function Loader({ text = "Loading your friends..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20" role="status">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-[#244d40]" />
      <p className="text-sm text-slate-500">{text}</p>
    </div>
  );
}
