import tracks from "@/data/tracks";
import Link from "next/link";

export default async function LessonPage({ params }) {

  const { track, level, lesson } = await params;

  const trackData = tracks[track];
  if (!trackData) return <div>Track not found</div>;

  const levelData = trackData.levels.find(l => l.id == level);
  if (!levelData) return <div>Level not found</div>;

  const lessonData = levelData.lessons.find(l => l.id == lesson);
  if (!lessonData) return <div>Lesson not found</div>;

  const content = lessonData.content;

  return (
    <div dir="rtl" className="bg-slate-900 text-white min-h-screen p-6">

      <h1 dir="rtl" className="text-3xl font-bold mb-6">
        {lessonData.title}
      </h1>

      {/* Concept */}
      <section dir="rtl" className="mb-6">
        <h2 dir="rtl" className="text-green-400 text-xl mb-2">Concept</h2>
        <p dir="rtl" className="text-gray-300 whitespace-pre-line">
          {content.concept}
        </p>
      </section>

      {/* Example */}
      <section dir="rtl" className="mb-6">
        <h2 dir="rtl" className="text-green-400 text-xl mb-2">Example</h2>
        <pre dir="rtl" className="bg-slate-800 p-4 rounded">
          {content.example}
        </pre>
      </section>

      {/* Task */}
      <section dir="rtl" className="mb-6">
        <h2 dir="rtl" className="text-green-400 text-xl mb-2">Task</h2>
        <p dir="rtl" className="text-gray-300 whitespace-pre-line">
          {content.task}
        </p>
      </section>

      {/* Project */}
      <section dir="rtl" className="mb-6">
        <h2 dir="rtl" className="text-green-400 text-xl mb-2">
          Mini Project: {content.project.title}
        </h2>

        <p dir="rtl" className="text-gray-300 mb-2">
          {content.project.description}
        </p>

        <pre dir="rtl" className="bg-slate-800 p-4 rounded mb-2">
          {content.project.code}
        </pre>

        <p dir="rtl" className="text-yellow-400">
          💡 {content.project.hint}
        </p>
      </section>

      <Link
  href={`/track/${track}`}
  dir="rtl" className="inline-block mb-6 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded"
>
  ← رجوع للصفحة السابقة
</Link>


    </div>
  );
}