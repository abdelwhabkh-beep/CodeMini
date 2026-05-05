import projects from "@/data/projects";

export default function ProjectPage({ params }) {
  const { track, project } = params;

  // 🔥 نجيب مشاريع التراك
  const trackProjects = projects[track];

  // 🔥 نجيب المشروع الحالي
  const projectData = trackProjects?.find(
    (p) => p.id === project
  );

  if (!trackProjects || !projectData) {
    return <div dir="rtl" className="p-6 text-white">Project not found</div>;
  }

  return (
    <div dir="rtl" className="bg-slate-900 text-white min-h-screen p-6">

      <h1 dir="rtl" className="text-2xl font-bold mb-4">
        {projectData.title} 🚀
      </h1>

      {/* 📌 Task */}
      <section dir="rtl" className="mb-6">
        <h2 dir="rtl" className="text-green-400">Task</h2>
        <p>{projectData.content?.task}</p>
      </section>

      {/* 💻 Code */}
      <section dir="rtl" className="mb-6">
        <h2 dir="rtl" className="text-green-400">Code</h2>
        <pre dir="rtl" className="bg-slate-800 p-4 rounded overflow-x-auto">
          {projectData.content?.code}
        </pre>
      </section>

      {/* 💡 Hint */}
      <section>
        <h2 dir="rtl" className="text-green-400">Hint</h2>
        <p>{projectData.content?.hint}</p>
      </section>

    </div>
  );
}