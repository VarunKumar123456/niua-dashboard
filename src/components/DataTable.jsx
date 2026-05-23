import { useState } from "react";

export default function DataTable({ data }) {
  const [search, setSearch] = useState("");

  const filtered = data.filter(d =>
    d.tenant.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-4">
      <h2 className="text-xl mb-4">📋 Property Data</h2>

      {/* 🔍 SEARCH */}
      <input
        className="p-3 mb-4 rounded bg-slate-700 text-white w-full"
        placeholder="Search city..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📊 TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full bg-slate-800 rounded overflow-hidden shadow">
          <thead>
            <tr className="text-cyan-400 bg-slate-900">
              <th className="p-3">City</th>
              <th className="p-3">Status</th>
              <th className="p-3">Collection</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((d, i) => (
              <tr
                key={i}
                className="text-center border-t border-slate-700 hover:bg-slate-700 transition"
              >
                <td className="p-3">{d.tenant}</td>
                <td className="p-3">{d.status}</td>
                <td className="p-3">₹ {d.collection_inr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}