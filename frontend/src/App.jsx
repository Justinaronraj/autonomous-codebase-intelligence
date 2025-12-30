import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import LoadingScreen from "./components/LoadingScreen";
import Dashboard from "./components/Dashboard";
import { analyzeRepository } from "./services/api";

function App() {
  const [repoUrl, setRepoUrl] = useState("");
  // Status: 'landing' | 'analyzing' | 'completed' | 'error'
  const [status, setStatus] = useState("landing");
  const [analysisData, setAnalysisData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleAnalyze = async () => {
    setStatus("analyzing");
    setErrorMsg("");

    try {
      const data = await analyzeRepository(repoUrl);
      setAnalysisData(data);
      setStatus("completed");
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected error occurred");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("landing");
    setRepoUrl("");
    setAnalysisData(null);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-purple/30 selection:text-brand-purple-100">
      <Navbar onReset={handleReset} />

      <main className="relative z-10">
        {status === "landing" && (
          <HeroSection
            repoUrl={repoUrl}
            setRepoUrl={setRepoUrl}
            onAnalyze={handleAnalyze}
            isAnalyzing={false}
          />
        )}

        {status === "analyzing" && (
          <LoadingScreen />
        )}

        {status === "completed" && (
          <Dashboard data={analysisData} repoUrl={repoUrl} />
        )}

        {status === "error" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="bg-red-500/10 p-6 rounded-2xl border border-red-500/20 max-w-md w-full">
              <h2 className="text-xl font-bold text-red-500 mb-2">Analysis Failed</h2>
              <p className="text-slate-300 mb-6">{errorMsg}</p>
              <button
                onClick={() => setStatus("landing")}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-white font-medium transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>
    </div>
  );
}

export default App;
