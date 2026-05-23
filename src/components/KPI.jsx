export default function KPI({ title, value }) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg text-center w-48 hover:scale-105 transition">
      <h4 className="text-slate-400">{title}</h4>
      <h2 className="text-cyan-400 text-2xl font-bold">{value}</h2>
    </div>
  );
}