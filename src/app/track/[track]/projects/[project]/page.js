import projects from "@/data/projects";
import Link from "next/link";

export default async function ProjectDetailsPage({ params }) {
  const { track, project } = await params;
  const trackProjects = projects[track];
  const projectData = trackProjects?.find((item) => item.id === project);

  if (!trackProjects || !projectData) {
    return (
      <main className="app-shell">
        <div className="content-shell">
          <div className="glass-panel rounded-lg p-6 text-red-200">المشروع غير موجود.</div>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="content-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">تفاصيل المشروع</span>
            <h1 className="section-title mt-5">{projectData.title}</h1>
          </div>
          <Link href={`/track/${track}/projects`} className="secondary-button">
            العودة للمشاريع
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.38fr_0.62fr]">
          <section className="glass-panel rounded-lg p-5 md:p-6">
            <span className="text-sm font-black text-[#8ff4db]">المطلوب</span>
            <p className="mt-3 leading-8 text-slate-300">{projectData.content?.task}</p>

            {projectData.content?.hint && (
              <div className="mt-5 rounded-lg border border-[#f8b84e]/30 bg-[#f8b84e]/10 p-4 font-bold leading-8 text-[#ffd890]">
                نصيحة: {projectData.content.hint}
              </div>
            )}
          </section>

          <section className="glass-panel rounded-lg p-5 md:p-6">
            <h2 className="text-2xl font-black text-white">الكود</h2>
            <pre className="code-block mt-4">
              <code>{projectData.content?.code}</code>
            </pre>
          </section>
        </div>
      </div>
    </main>
  );
}
