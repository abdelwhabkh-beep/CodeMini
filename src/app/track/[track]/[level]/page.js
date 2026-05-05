import tracks from "@/data/tracks";

export default function LevelPage({ params }) {
  const { track, level } = params;

  const trackData = tracks[track];
  const levelData = trackData?.levels.find(l => l.id == level);

  if (!levelData) return <div>Level not found</div>;

  return (
    <div dir="rtl" className="bg-slate-900 text-white min-h-screen p-6">

      <h1 dir="rtl" className="text-2xl font-bold mb-6">
        {trackData.title} - {levelData.title}
      </h1>

      <div dir="rtl" className="grid grid-cols-2 gap-4">
        {levelData.lessons.map((lesson) => (
          <a
            key={lesson.id}
            href={`/track/${track}/${level}/${lesson.id}`}
            dir="rtl" className="bg-slate-800 p-4 rounded hover:bg-slate-700"
          >
            <h3 dir="rtl" className="font-bold">{lesson.title}</h3>
            <p dir="rtl" className="text-sm text-gray-400">
              {lesson.description}
            </p>
          </a>
        ))}
      </div>

    </div>
  );
}