export default function Card({ title, description, link }) {
  return (
    <div className="bg-slate-800 p-4 rounded-xl shadow hover:scale-105 transition">
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="text-gray-400">{description}</p>

      <a href={link} className="text-green-400 mt-2 block">
        Start ←
      </a>
    </div>
  );
}