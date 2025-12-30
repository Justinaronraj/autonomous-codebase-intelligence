function AnalysisStatus({ status, data }) {
  if (!status) return null;

  return (
    <div className="mt-8 bg-slate-800  border border-slate-700 rounded-xl p-6">
      {status === "analyzing" && (
        <div className="flex items-center gap-3 text-indigo-400">
          <div className="h-3 w-3 rounded-full bg-indigo-500 animate-pulse" />
          <span>Analyzing repository…</span>
        </div>
      )}

      {status === "completed" && data && (
        <>
          <h3 className="text-xl font-semibold text-green-400 mb-2">
            {data.message}
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm text-slate-300 my-4">
            <p>Total Files: {data.totalFiles}</p>
            <p>Readable Files: {data.readableFiles}</p>
            <p>Total Chunks: {data.totalChunks}</p>
            <p>Analyzed Chunks: {data.analyzedChunks}</p>
          </div>

          <div className="space-y-4 mt-6">
            {data.documentation.map((doc) => (
              <div
                key={doc.chunk}
                className="bg-slate-900 border border-slate-700 rounded-lg p-4"
              >
                <h4 className="text-indigo-400 font-medium mb-2">
                  Chunk {doc.chunk}
                </h4>

                <pre className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {doc.analysis}
                </pre>
              </div>
            ))}
          </div>
        </>
      )}

      {status === "error" && (
        <p className="text-red-400">
          ❌ Failed to analyze repository. Please try again.
        </p>
      )}
    </div>
  );
}

export default AnalysisStatus;
