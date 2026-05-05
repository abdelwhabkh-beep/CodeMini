import tracks from "@/data/tracks";
import Link from "next/link";

export default async function TrackPage({ params }) {

  const resolvedParams = await params; // 👈 دي أهم سطر
  const track = resolvedParams.track;

  const trackKey = track?.toLowerCase();
  const trackData = tracks[trackKey];

  if (!trackData) {
    return <div className="text-red-500">Track "{track}" not found</div>;
  }

  return (
    <div dir="rtl" className="bg-slate-900 text-white min-h-screen p-6">

      <h1 dir="rtl" className="text-3xl font-bold mb-6">
        {trackData.title} Track 🚀
      </h1>

      <Link
        href={`/track/${trackKey}/projects`}
        dir="rtl" className="bg-green-700 px-4 py-2 rounded mb-6 inline-block"
      >
        المشاريع والاسئلة 🚀
      </Link>

      {trackData.levels.map((level) => (
        <div key={level.id} dir="rtl" className="mb-6">

          <h2 dir="rtl" className="text-xl text-green-400 mb-2">
            {level.title}
          </h2>

          <div dir="rtl" className="grid grid-cols-2 gap-4">
            {level.lessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/track/${trackKey}/${level.id}/${lesson.id}`}
                dir="rtl" className="bg-slate-800 p-4 rounded hover:bg-slate-700"
              >
                <h3 dir="rtl" className="font-bold">{lesson.title}</h3>
                <p dir="rtl" className="text-sm text-gray-400">
                  {lesson.description}
                </p>
              </Link>
            ))}
          </div>

        </div>
      ))}

<Link
  href="/"
  dir="rtl" className="inline-block mb-6 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded"
>
  → رجوع للصفحة الرئيسية
</Link>


    </div>
  );
}