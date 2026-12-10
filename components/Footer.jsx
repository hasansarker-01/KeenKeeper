export default function Footer() {
  return (
    <footer className="bg-[#244d40] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6">
        <img src="/icons/logo-xl.png" alt="KeenKeeper" className="mx-auto h-12 w-auto" />
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/80">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
        <h3 className="mt-8 text-sm font-semibold">Social Links</h3>
        <div className="mt-3 flex  justify-center gap-3 p-0">
          {[
            { src: "/icons/instagram.png", label: "Instagram" },
            { src: "/icons/facebook.png", label: "Facebook" },
            { src: "/icons/twitter.png", label: "X" },
          ].map((s) => (
            <a key={s.label} href="#" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform hover:scale-110">
              <img src={s.src} alt="" className="h-9 w-9" />
            </a>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
          <p>© 2026 KeenKeeper. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
