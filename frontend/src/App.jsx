import Dashboard from "./components/Dashboard";
import GlobalEnvironment3D from "./components/GlobalEnvironment3D"; // <-- New import

function App() {
  return (
    <div className="min-h-screen font-sans">
      {/* 1. RENDER THE GLOBAL 3D ENVIRONMENT (Treat it like a unified background) */}
      <GlobalEnvironment3D />

      {/* 2. RENDER THE REGULAR HTML UI ( overlaid panels ) */}
      <div className="relative z-10">
        {/* Modern transparent header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 px-6 md:px-10 border-b border-neutral-border bg-neutral-soft/80 backdrop-blur-sm sticky top-0 z-50">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-soft-text-main mb-2">
              Edge Agentic System
            </h2>
            <p className="text-soft-text-muted font-mono text-sm">
              Unified context-aware monitor
            </p>
          </div>
          {/* Header Controls go here */}
        </header>

        {/* Dashboard Content */}
        <main className="p-6 md:p-10 space-y-10">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
