import tracks from "@/data/tracks";
import Link from "next/link";

export default async function LevelPage({ params }) {
  const { track, level } = await params;
  const trackData = tracks[track];
  const levelData = trackData?.levels.find((item) => item.id == level);

  if (!levelData) {
    return (
      <main className="app-shell">
        <div className="content-shell">
          <div className="glass-panel rounded-lg p-6 text-red-200">المستوى غير موجود.</div>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="content-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">{trackData.title}</span>
            <h1 className="section-title mt-5">{levelData.title}</h1>
          </div>
          <Link href={`/track/${track}`} className="secondary-button">
            العودة للمسار
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {levelData.lessons.map((lesson, index) => (
            <Link
              key={lesson.id}
              href={`/track/${track}/${level}/${lesson.id}`}
              className="learning-card p-5"
            >
              <span className="text-sm font-black text-[#8ff4db]">درس {index + 1}</span>
              <h3 className="mt-3 text-xl font-black text-white">{lesson.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{lesson.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
