import Link from "next/link";

const accents = {
  HTML: "from-[#ff8a4c]/22 to-[#f8b84e]/10 border-[#ff8a4c]/30",
  Python: "from-[#46b7ff]/22 to-[#18d0a2]/10 border-[#46b7ff]/30",
  "C#": "from-[#18d0a2]/20 to-[#f8b84e]/10 border-[#18d0a2]/30",
};

export default function Card({ title, description, link, meta }) {
  return (
    <Link
      href={link}
      className={`learning-card group flex min-h-56 flex-col justify-between bg-gradient-to-br p-6 ${accents[title] || "from-white/10 to-white/5 border-white/15"}`}
    >
      <div>
        <div className="mb-8 flex items-center justify-between">
          <span className="rounded-lg border border-white/10 bg-white/10 px-3 py-1 text-sm font-bold text-slate-200">
            {meta}
          </span>
          <span className="text-3xl font-black text-white/20 transition group-hover:text-white/40">
            {title}
          </span>
        </div>

        <h3 className="mb-3 text-2xl font-black text-white">{title}</h3>
        <p className="leading-7 text-slate-300">{description}</p>
      </div>

      <span className="mt-8 inline-flex w-fit items-center rounded-lg bg-white px-4 py-2 text-sm font-black text-[#06111d] transition group-hover:bg-[#18d0a2]">
        ابدأ المسار
      </span>
    </Link>
  );
}
