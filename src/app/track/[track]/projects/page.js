"use client";

import { useState, use } from "react";
import projects from "@/data/projects";
import Link from "next/link";

export default function ProjectPage({ params }) {
  const resolvedParams = use(params);
  const track = resolvedParams?.track;
  const trackProjects = projects[track];
  const projectData = trackProjects?.[0];

  if (!trackProjects || !projectData) {
    return (
      <main className="app-shell">
        <div className="content-shell">
          <div className="glass-panel rounded-lg p-6 text-red-200">المشروع غير موجود.</div>
        </div>
      </main>
    );
  }

  const questions = projectData.questions || [];
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    let newScore = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) newScore++;
    });

    setScore(newScore);
    setSubmitted(true);
  };

  return (
    <main className="app-shell">
      <div className="content-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">مشروع واختبار</span>
            <h1 className="section-title mt-5">{projectData.title}</h1>
            <p className="mt-4 max-w-2xl leading-8 text-slate-300">{projectData.description}</p>
          </div>
          <Link href={`/track/${track}`} className="secondary-button">
            العودة للمسار
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.64fr_0.36fr]">
          <section className="space-y-5">
            {projectData.content?.code && (
              <div className="glass-panel rounded-lg p-5 md:p-6">
                <h2 className="text-2xl font-black text-white">الكود المقترح</h2>
                <pre className="code-block mt-4">
                  <code>{projectData.content.code}</code>
                </pre>
              </div>
            )}

            {projectData.content?.task && (
              <div className="glass-panel rounded-lg p-5 md:p-6">
                <span className="text-sm font-black text-[#8ff4db]">المطلوب</span>
                <p className="mt-3 leading-8 text-slate-300">{projectData.content.task}</p>
              </div>
            )}

            {projectData.content?.hint && (
              <div className="rounded-lg border border-[#f8b84e]/30 bg-[#f8b84e]/10 p-5 font-bold leading-8 text-[#ffd890]">
                نصيحة: {projectData.content.hint}
              </div>
            )}
          </section>

          <aside className="glass-panel h-fit rounded-lg p-5 md:p-6">
            <h2 className="text-2xl font-black text-white">ارفع مشروعك</h2>
            <p className="mt-3 leading-7 text-slate-400">
              بعد تنفيذ المطلوب، ارفع الملف هنا لتحتفظ بتقدمك داخل المسار.
            </p>

            <input
              type="file"
              className="mt-5 block w-full cursor-pointer rounded-lg border border-white/10 bg-white/[0.04] p-3 text-sm text-slate-300 file:ml-4 file:rounded-lg file:border-0 file:bg-[#18d0a2] file:px-4 file:py-2 file:text-sm file:font-black file:text-[#06111d]"
            />
          </aside>
        </div>

        {questions.length > 0 && (
          <section className="glass-panel mt-8 rounded-lg p-5 md:p-6">
            <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-black text-[#8ff4db]">اختبار سريع</span>
                <h2 className="mt-2 text-2xl font-black text-white">اختبر فهمك</h2>
              </div>
              <span className="rounded-lg border border-white/10 px-3 py-2 text-sm font-bold text-slate-300">
                {questions.length} أسئلة
              </span>
            </div>

            <div className="space-y-5">
              {questions.map((q, qIndex) => (
                <div key={qIndex} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <p className="mb-4 text-lg font-bold leading-8 text-white">
                    {qIndex + 1}. {q.q}
                  </p>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {q.options.map((opt, optIndex) => {
                      const isSelected = answers[qIndex] === optIndex;
                      const isCorrect = q.answer === optIndex;
                      const isWrongSelection = submitted && isSelected && !isCorrect;
                      const optionStateClass = submitted
                        ? isCorrect
                          ? "border-[#18d0a2] bg-[#18d0a2] text-[#06111d]"
                          : isWrongSelection
                            ? "border-red-400 bg-red-500/20 text-red-100"
                            : "border-white/10 bg-[#07101c]/80 text-slate-400"
                        : isSelected
                          ? "border-[#18d0a2] bg-[#18d0a2] text-[#06111d]"
                          : "border-white/10 bg-[#07101c]/80 text-slate-200 hover:border-[#46b7ff]/60";

                      return (
                        <button
                          key={optIndex}
                          onClick={() => handleSelect(qIndex, optIndex)}
                          disabled={submitted}
                          className={`rounded-lg border p-3 text-right font-bold transition disabled:cursor-default ${optionStateClass}`}
                        >
                          <span>{opt}</span>
                          {submitted && isCorrect && (
                            <span className="mt-2 block text-xs font-black">الإجابة الصحيحة</span>
                          )}
                          {isWrongSelection && (
                            <span className="mt-2 block text-xs font-black">إجابتك</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <button onClick={handleSubmit} className="primary-button mt-6 w-full">
              إرسال الإجابات
            </button>

            {submitted && (
              <div className="mt-6 rounded-lg border border-[#46b7ff]/30 bg-[#46b7ff]/10 p-5 text-center">
                <p className="text-2xl font-black text-white">
                  نتيجتك: {score} / {questions.length}
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
