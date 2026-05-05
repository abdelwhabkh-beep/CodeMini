import Card from "./components/Card";

export default function Home() {
  return (
    <main className="bg-slate-900 min-h-screen">

      <div dir="rtl" className="p-6 text-white">
        <h1 dir="rtl" className="text-3xl font-bold mb-5">
          تعلم البرمجة من خلال البناء 🚀
        </h1>

        <p dir="rtl" className="mb-6">
          لا دروس مملة. فقط مشاريع صغيرة.
        </p>

        <div dir="rtl" className="grid grid-cols-3 gap-4">
          <Card 
            title="HTML"
            description="بناء مواقع حقيقية"
            link="/track/html"
          />
          <Card 
            title="Python"
            description="تعلم المنطق بسرعة"
            link="/track/python"
          />
          <Card 
            title="C#"
            description="تطوير الألعاب والتطبيقات"
            link="/track/csharp"
          />
        </div>
      </div>
    </main>
  );
}