export default function Filter({ city, setCity }) {
  const cities = ["All","Delhi","Mumbai","Pune","Bengaluru","Hyderabad"];

  return (
    <select
      value={city}
      onChange={(e) => setCity(e.target.value)}
      className="p-3 rounded bg-slate-700 text-white"
    >
      {cities.map(c => <option key={c}>{c}</option>)}
    </select>
  );
}