import { useState, useEffect } from "react";
import MemoryChart from "./MemoryChart";
import KPIStats from "./KPIStats";
import { Activity, AlertTriangle } from "lucide-react"; // Added Alert icon
import PredictionCard from "./PredictionCard";

export default function Dashboard() {
  const [context, setContext] = useState("working");
  const [pressure, setPressure] = useState(40);
  const [systemData, setSystemData] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/v1/allocate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            current_context: context,
            memory_pressure: pressure,
          }),
        });

        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }

        const data = await res.json();
        setSystemData(data);
        setIsOffline(false);
        setErrorMsg("");
      } catch (error) {
        console.error("Fetch Error:", error);
        setIsOffline(true);

        setErrorMsg(error.message);
      }
    };
    fetchData();
  }, [context, pressure]);

  if (isOffline) {
    return (
      <div className="flex h-screen items-center justify-center text-textMain p-10 flex-col gap-6 bg-app">
        <div className="relative">
          <Activity size={64} className="text-accentSecondary animate-pulse" />
          <AlertTriangle
            size={24}
            className="text-accentPrimary absolute -top-2 -right-2"
          />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight mb-2">
            Neural Connection Lost
          </h2>
          <p className="text-textMuted max-w-md">
            The frontend cannot reach the Python FastAPI server.
            <span className="block mt-2 font-mono text-accentSecondary text-sm">
              Error: {errorMsg || "Connection Refused"}
            </span>
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 bg-card border border-borderCol rounded-xl hover:bg-borderCol transition-all text-sm font-bold uppercase tracking-widest"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!systemData) {
    return (
      <div className="flex h-screen items-center justify-center bg-app text-textMain font-mono tracking-widest uppercase">
        <span className="animate-pulse">Synchronizing Agent...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10 relative z-10">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 pb-6 border-b border-borderCol gap-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
            Edge Agent <span className="text-accentPrimary">Monitor</span>
          </h2>
          <p className="text-textMuted font-mono text-sm tracking-widest uppercase">
            Neural Context Allocation
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 items-center bg-card/40 backdrop-blur-xl p-4 rounded-2xl border border-borderCol shadow-2xl w-full lg:w-auto">
          <select
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="bg-app text-textMain border border-borderCol p-3 rounded-xl outline-none focus:border-accentPrimary w-full sm:w-48 cursor-pointer transition-all"
          >
            <option value="commuting">Morning Commute</option>
            <option value="working">Deep Work</option>
            <option value="gaming">Heavy Gaming</option>
          </select>

          <div className="flex flex-col w-full sm:w-48">
            <div className="flex justify-between mb-2">
              <label className="text-[10px] uppercase tracking-widest text-textMuted font-bold">
                Pressure
              </label>
              <span className="text-sm font-mono text-accentSecondary font-bold">
                {pressure}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={pressure}
              onChange={(e) => setPressure(Number(e.target.value))}
              className="accent-accentPrimary cursor-pointer h-1.5 bg-borderCol rounded-full appearance-none"
            />
          </div>
        </div>
      </header>

      <KPIStats stats={systemData.stats} />

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
        <div className="col-span-1">
          <PredictionCard
            predictedApp={systemData.predicted_app}
            accuracy={systemData.stats.predictionAccuracy}
            context={context}
            pressure={pressure}
          />
        </div>
        <div className="col-span-1 lg:col-span-2">
          <MemoryChart data={systemData.allocation} />
        </div>
      </main>
    </div>
  );
}
