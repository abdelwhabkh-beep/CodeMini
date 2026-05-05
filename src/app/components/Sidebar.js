export default function Sidebar() {
  return (
    <aside className="bg-slate-800 text-white w-60 p-4 min-h-screen">
      <h2 className="mb-4 font-bold">Tracks</h2>

      <ul className="space-y-2">
        <li><a href="/track/html">HTML</a></li>
        <li><a href="/track/python">Python</a></li>
        <li><a href="/track/csharp">C#</a></li>
      </ul>
    </aside>
  );
}
