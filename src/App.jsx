import { useEffect, useState } from "react";
import ChartView from "./components/ChartView";
import ChatBot from "./components/ChatBot";
import DataTable from "./components/DataTable";
import Filter from "./components/Filter";
import KPI from "./components/KPI";
import { calculateKPIs, getCityData } from "./utils/calculations";

function App() {
  const [data, setData] = useState([]);
  const [city, setCity] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/properties.json")
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="bg-slate-900 min-h-screen flex items-center justify-center">
        <h1 className="text-white text-2xl animate-pulse">
          Loading Dashboard...
        </h1>
      </div>
    );
  }

  const filteredData =
    city === "All" ? data : data.filter(d => d.tenant === city);

  const { total, approved, rejected, totalCollection } =
    calculateKPIs(filteredData);

  const chartData = getCityData(data);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          🏙️ NIUA Smart Dashboard
        </h1>

        <Filter city={city} setCity={setCity} />
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <KPI title="Total Properties" value={total} />
        <KPI title="Approved" value={approved} />
        <KPI title="Rejected" value={rejected} />
        <KPI title="Collection ₹" value={totalCollection.toFixed(2)} />
      </div>

      {/* CHART */}
      <div className="bg-slate-800 p-6 rounded-xl mt-8 shadow-lg">
        <h2 className="text-xl mb-4">📊 City-wise Collection</h2>
        <ChartView data={chartData} />
      </div>

      {/* CHATBOT */}
      <div className="bg-slate-800 p-6 rounded-xl mt-8 shadow-lg">
        <ChatBot data={filteredData} />
      </div>

      {/* TABLE */}
      <div className="bg-slate-800 p-6 rounded-xl mt-8 shadow-lg">
        <DataTable data={filteredData} />
      </div>


      {/* FOOTER */}
      <p className="text-center text-slate-400 mt-10">
        Built for National Institute of Urban Affairs (NIUA) 🚀
      </p>

    </div>
  );
}

export default App;