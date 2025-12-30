function RepoInput({ repoUrl, setRepoUrl, onAnalyze, status }) {
  return (
    <div className="mt-12 bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-4">
        Analyze a GitHub Repository
      </h2>

      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          placeholder="https://github.com/username/repository"
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={onAnalyze}
          disabled={status === "analyzing"}
          className={`rounded-lg px-6 py-3 font-medium transition-colors ${
            status === "analyzing"
              ? "bg-indigo-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {status === "analyzing" ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      <p className="mt-3 text-sm text-slate-400">
        Public repositories only. Analysis may take a few minutes.
      </p>
    </div>
  );
}

export default RepoInput;
