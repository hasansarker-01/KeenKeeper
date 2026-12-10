import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#244d40]">404</p>
      <h1 className="mt-3 text-4xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-500">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="mt-8 rounded-md bg-[#244d40] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1c3c32]">
        Back to Home
      </Link>
    </div>
  );
}
