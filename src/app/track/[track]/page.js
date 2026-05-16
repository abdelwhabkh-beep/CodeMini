import tracks from "@/data/tracks";
import Link from "next/link";

export default async function TrackPage({ params }) {
  const { track } = await params;
  const trackKey = track?.toLowerCase();
  const trackData = tracks[trackKey];

  if (!trackData) {
    return (
      <main className="app-shell">
        <div className="content-shell">
          <div className="glass-panel rounded-lg p-6 text-red-200">المسار غير موجود.</div>
        </div>
      </main>
    );
  }

  const lessonCount = trackData.levels.reduce((total, level) => total + level.lessons.length, 0);

  return (
    <main className="app-shell">
      <div className="content-shell">
        <section className="glass-panel rounded-lg p-6 md:p-8">
          <span className="eyebrow">مسار تعليمي</span>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 className="section-title">{trackData.title}</h1>
              <p className="mt-4 max-w-2xl leading-8 text-slate-300">
                خطة عملية مقسمة إلى مستويات واضحة. افتح درسًا، نفذ المثال، ثم حوله إلى مشروع صغير.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/track/${trackKey}/projects`} className="primary-button">
                المشاريع والاختبارات
              </Link>
              <Link href="/" className="secondary-button">
                العودة للرئيسية
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <strong className="block text-2xl font-black text-white">{trackData.levels.length}</strong>
              <span className="text-sm font-semibold text-slate-400">مستويات</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <strong className="block text-2xl font-black text-white">{lessonCount}</strong>
              <span className="text-sm font-semibold text-slate-400">دروس</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <strong className="block text-2xl font-black text-white">عملي</strong>
              <span className="text-sm font-semibold text-slate-400">أسلوب التعلم</span>
            </div>
          </div>
        </section>

        <section className="mt-8 space-y-6">
          {trackData.levels.map((level) => (
            <div key={level.id} className="glass-panel rounded-lg p-5 md:p-6">
              <div className="mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                <div>
                  <span className="text-sm font-black text-[#8ff4db]">المستوى {level.id}</span>
                  <h2 className="mt-1 text-2xl font-black text-white">{level.title}</h2>
                </div>
                <span className="rounded-lg border border-white/10 px-3 py-2 text-sm font-bold text-slate-300">
                  {level.lessons.length} دروس
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {level.lessons.map((lesson, index) => (
                  <Link
                    key={lesson.id}
                    href={`/track/${trackKey}/${level.id}/${lesson.id}`}
                    className="learning-card group p-5"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-lg bg-[#18d0a2]/12 px-3 py-1 text-sm font-black text-[#8ff4db]">
                        درس {index + 1}
                      </span>
                      <span className="text-sm font-bold text-slate-500 transition group-hover:text-slate-300">
                        افتح الدرس
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white">{lesson.title}</h3>
                    <p className="mt-3 leading-7 text-slate-400">{lesson.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
