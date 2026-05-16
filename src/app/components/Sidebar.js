import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="glass-panel w-full rounded-lg p-4 text-white md:w-64">
      <h2 className="mb-4 text-sm font-black text-slate-300">المسارات</h2>

      <ul className="space-y-2">
        <li>
          <Link className="block rounded-lg px-3 py-2 font-bold transition hover:bg-white/10" href="/track/html">
            HTML
          </Link>
        </li>
        <li>
          <Link className="block rounded-lg px-3 py-2 font-bold transition hover:bg-white/10" href="/track/python">
            Python
          </Link>
        </li>
        <li>
          <Link className="block rounded-lg px-3 py-2 font-bold transition hover:bg-white/10" href="/track/csharp">
            C#
          </Link>
        </li>
      </ul>
    </aside>
  );
}
