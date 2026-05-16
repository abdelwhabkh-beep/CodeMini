import tracks from "@/data/tracks";
import Link from "next/link";

function LessonSection({ label, title, children }) {
  return (
    <section className="glass-panel rounded-lg p-5 md:p-6">
      <span className="text-sm font-black text-[#8ff4db]">{label}</span>
      <h2 className="mt-2 text-2xl font-black text-white">{title}</h2>
      <div className="mt-4 leading-8 text-slate-300">{children}</div>
    </section>
  );
}

export default async function LessonPage({ params }) {
  const { track, level, lesson } = await params;

  const trackData = tracks[track];
  if (!trackData) return <div>Track not found</div>;

  const levelData = trackData.levels.find((item) => item.id == level);
  if (!levelData) return <div>Level not found</div>;

  const lessonData = levelData.lessons.find((item) => item.id == lesson);
  if (!lessonData) return <div>Lesson not found</div>;

  const content = lessonData.content;

  return (
    <main className="app-shell">
      <div className="content-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">
              {trackData.title} - {levelData.title}
            </span>
            <h1 className="section-title mt-5">{lessonData.title}</h1>
          </div>
          <Link href={`/track/${track}`} className="secondary-button">
            العودة للمسار
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.78fr_0.22fr]">
          <div className="space-y-5">
            <LessonSection label="الفكرة" title="افهم المفهوم">
              <p className="whitespace-pre-line">{content.concept}</p>
            </LessonSection>

            <LessonSection label="مثال" title="شاهد الكود">
              <pre className="code-block">
                <code>{content.example}</code>
              </pre>
            </LessonSection>

            <LessonSection label="تحدي" title="طبق بنفسك">
              <p className="whitespace-pre-line">{content.task}</p>
            </LessonSection>

            <LessonSection label="مشروع صغير" title={content.project.title}>
              <p className="mb-4 whitespace-pre-line">{content.project.description}</p>
              <pre className="code-block mb-4">
                <code>{content.project.code}</code>
              </pre>
              <p className="rounded-lg border border-[#f8b84e]/30 bg-[#f8b84e]/10 p-4 font-bold text-[#ffd890]">
                نصيحة: {content.project.hint}
              </p>
            </LessonSection>
          </div>

          <aside className="glass-panel h-fit rounded-lg p-5">
            <h2 className="text-lg font-black text-white">خطة الدرس</h2>
            <ol className="mt-4 space-y-3 text-sm font-bold text-slate-300">
              <li className="rounded-lg bg-white/[0.04] p-3">1. اقرأ الفكرة</li>
              <li className="rounded-lg bg-white/[0.04] p-3">2. انسخ المثال وجربه</li>
              <li className="rounded-lg bg-white/[0.04] p-3">3. نفذ التحدي</li>
              <li className="rounded-lg bg-white/[0.04] p-3">4. طور المشروع</li>
            </ol>
          </aside>
        </div>
      </div>
    </main>
  );
}
