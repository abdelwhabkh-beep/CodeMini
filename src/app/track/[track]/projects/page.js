"use client";

import { useState, use } from "react";
import projects from "@/data/projects";
import Link from "next/link";

export default function ProjectPage({ params }) {
  // ✅ فك الـ params (مهم جداً في Next 15)
  const resolvedParams = use(params);

  const track = resolvedParams?.track;
  const trackProjects = projects[track];

  const projectData = trackProjects?.[0];


  if (!trackProjects || !projectData) {
    return <div dir="rtl" className="p-6 text-white">Project not found</div>;
  }

  // 🎯 Quiz
  const questions = projectData.questions || [];

  const [answers, setAnswers] = useState(
    Array(questions.length).fill(null)
  );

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
    <div dir="rtl" className="bg-slate-900 text-white min-h-screen p-6">

      {/* 🔥 Project Info */}
      <h1 dir="rtl" className="text-3xl font-bold mb-4">
        {projectData.title} 🚀
      </h1>

      <p dir="rtl" className="text-gray-300 mb-4">
        {projectData.description}
      </p>

      {/* 💻 Code */}
      {projectData.content?.code && (
        <pre dir="rtl" className="bg-slate-800 p-4 rounded mb-6 overflow-x-auto text-green-400">
          <code>{projectData.content.code}</code>
        </pre>
      )}

      {/* 🎯 Task */}
      {projectData.content?.task && (
        <p dir="rtl" className="mb-4">
          🎯 {projectData.content.task}
        </p>
      )}

      {/* 💡 Hint */}
      {projectData.content?.hint && (
        <p dir="rtl" className="mb-6 text-green-400">
          💡 {projectData.content.hint}
        </p>
      )}

      {/* 📤 Upload */}
      <div dir="rtl" className="bg-slate-800 p-6 rounded-lg mb-8 border border-slate-700">
        <h2 dir="rtl" className="text-2xl font-bold mb-4">ارفع مشريعك 📤</h2>

        <input
          type="file"
          dir="rtl" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-500 file:text-white hover:file:bg-green-600 cursor-pointer"
        />
      </div>

      {/* 🧠 Quiz */}
      {questions.length > 0 && (
        <div dir="rtl" className="bg-slate-800 p-6 rounded-lg">

          <h2 dir="rtl" className="text-2xl font-bold mb-6">
            اختبر معلوماتك 🧠
          </h2>

          {questions.map((q, qIndex) => (
            <div key={qIndex} dir="rtl" className="mb-8 p-4 bg-slate-900 rounded border-r-4 border-green-500">

              <p dir="rtl" className="mb-4 text-lg font-medium">
                {qIndex + 1}. {q.q}
              </p>

              <div dir="rtl" className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((opt, optIndex) => (
                  <button
                    key={optIndex}
                    onClick={() => handleSelect(qIndex, optIndex)}
                    dir="rtl" className={`p-3 rounded text-right transition-all ${
                      answers[qIndex] === optIndex
                        ? "bg-green-600"
                        : "bg-slate-700 hover:bg-slate-600"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

            </div>
          ))}

          <button
            onClick={handleSubmit}
            dir="rtl" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors mt-4"
          >
            إرسال الإجابات
          </button>

          {submitted && (
            <div dir="rtl" className="mt-6 p-4 bg-blue-900 text-center rounded-lg">
              <p className="text-2xl">
                🎉 نتيجتك: {score} / {questions.length}
              </p>
            </div>
          )}

        </div>
      )}

<Link
  href={`/track/${track}`}
  dir="rtl" className="inline-block mb-6 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded"
>
  → رجوع للصفحة السابقة
</Link>


    </div>
  );
}