import Card from "./components/Card";

const tracks = [
  {
    title: "HTML",
    description: "ابن أول صفحاتك، افهم هيكل الويب، وحول الأفكار الصغيرة إلى واجهات حقيقية.",
    link: "/track/html",
    meta: "أساسيات الويب",
  },
  {
    title: "Python",
    description: "تعلم التفكير البرمجي بخطوات واضحة وتطبيقات بسيطة تمنحك ثقة من أول تجربة.",
    link: "/track/python",
    meta: "منطق وحل مشكلات",
  },
  {
    title: "C#",
    description: "ادخل عالم التطبيقات والألعاب بمشاريع عملية ومهام قابلة للتطوير.",
    link: "/track/csharp",
    meta: "تطبيقات وألعاب",
  },
];

const stats = [
  ["3", "مسارات مركزة"],
  ["30+", "درس وتحدي"],
  ["100%", "تعلم بالمشاريع"],
];

export default function Home() {
  return (
    <main className="app-shell">
      <section className="content-shell">
        <div className="grid items-center gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="eyebrow">منصة صغيرة لتعلم كبير</span>
            <h1 className="section-title mt-6 max-w-4xl">
              تعلم البرمجة من خلال البناء، لا من خلال الحفظ.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-300">
              CodeMini يحول الدرس إلى مشروع صغير، والسؤال إلى تجربة، وكل مسار إلى رحلة واضحة
              تبدأ من الأساسيات وتصل بك إلى تطبيقات ملموسة.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#tracks" className="primary-button">
                اختر مسارك
              </a>
              <a href="/track/html" className="secondary-button">
                ابدأ من HTML
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {stats.map(([value, label]) => (
                <div key={label} className="glass-panel rounded-lg p-4">
                  <strong className="block text-2xl font-black text-white">{value}</strong>
                  <span className="mt-1 block text-sm font-semibold text-slate-400">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-lg p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-black">تجربة تعلم اليوم</span>
              <span className="rounded-lg bg-[#18d0a2]/15 px-3 py-1 text-xs font-black text-[#8ff4db]">
                مباشر
              </span>
            </div>

            <div className="space-y-3">
              {["افهم الفكرة", "شاهد مثال قصير", "طبق تحدي صغير", "ارفع مشروعك"].map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-black text-[#06111d]">
                    {index + 1}
                  </span>
                  <span className="font-bold text-slate-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section id="tracks" className="py-10">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">المسارات</span>
              <h2 className="mt-4 text-3xl font-black text-white">ابدأ من المسار الذي يناسب هدفك</h2>
            </div>
            <p className="max-w-xl leading-8 text-slate-400">
              كل بطاقة تقودك إلى دروس منظمة، أمثلة، وتحديات تجعل التعلم محسوسًا بدل ما يكون مجرد قراءة.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {tracks.map((track) => (
              <Card key={track.title} {...track} />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
