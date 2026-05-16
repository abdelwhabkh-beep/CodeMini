import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#08111f]/82 text-white backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#18d0a2] to-[#46b7ff] font-black text-[#06111d]">
            CM
          </span>
          <span>
            <span className="block text-lg font-black">CodeMini</span>
            <span className="block text-xs font-semibold text-slate-400">
              تعلم. ابن. شارك.
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
          <Link href="/" className="rounded-lg px-3 py-2 transition hover:bg-white/10">
            الرئيسية
          </Link>
          <Link href="/track/html" className="rounded-lg px-3 py-2 transition hover:bg-white/10">
            HTML
          </Link>
          <Link href="/track/python" className="rounded-lg px-3 py-2 transition hover:bg-white/10">
            Python
          </Link>
          <Link href="/track/csharp" className="rounded-lg px-3 py-2 transition hover:bg-white/10">
            C#
          </Link>
        </div>
      </div>
    </nav>
  );
}
