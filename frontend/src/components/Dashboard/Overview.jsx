import React from 'react';
import { FileText, Database, Layers, GitBranch, ArrowRight } from 'lucide-react';

const Overview = ({ data }) => {
    // Safe defaults if data is missing or different shape
    const totalFiles = data?.totalFiles || 0;
    const readableFiles = data?.readableFiles || 0;
    const analyzedChunks = data?.analyzedChunks || 0;
    const docs = data?.documentation || [];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-100">Overview</h2>
                <p className="text-slate-400 mt-1">
                    Analysis completed successfully. Here's a high-level summary of the repository.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
                    <FileText className="w-6 h-6 text-brand-purple mb-2" />
                    <span className="text-2xl font-bold text-slate-100">{totalFiles}</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">Total Files</span>
                </div>
                <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
                    <Code2Icon className="w-6 h-6 text-sky-400 mb-2" />
                    <span className="text-2xl font-bold text-slate-100">{readableFiles}</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">Readable Code</span>
                </div>
                <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
                    <Layers className="w-6 h-6 text-emerald-400 mb-2" />
                    <span className="text-2xl font-bold text-slate-100">{analyzedChunks}</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">Chuncks Analyzed</span>
                </div>
                <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
                    <Database className="w-6 h-6 text-amber-400 mb-2" />
                    <span className="text-2xl font-bold text-slate-100">-</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">Size (KB)</span>
                </div>
            </div>

            {/* Main Analysis Content */}
            <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-brand-purple" />
                    Repository Insights
                </h3>

                <div className="space-y-4">
                    {docs.length > 0 ? (
                        docs.map((doc, i) => (
                            <div key={i} className="border-b border-slate-700/50 pb-4 last:border-0 last:pb-0">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded">
                                        {doc.filePath}
                                    </span>
                                </div>
                                <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">
                                    {doc.analysis}
                                </p>
                            </div>
                        ))
                    ) : (
                        <p className="text-slate-500 italic">No detailed analysis available.</p>
                    )}
                </div>
            </div>

            {/* Where to start - Placeholder simulation based on file list */}
            <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-100 mb-4">Where to Start</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {docs.slice(0, 4).map((doc, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-800/30 transition-colors">
                            <div className="mt-1">
                                <ArrowRight className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div>
                                <div className="text-sm font-medium text-slate-200 mb-1">{doc.filePath}</div>
                                <div className="text-xs text-slate-500">Key component identified in analysis.</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Helper Icon
const Code2Icon = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
    </svg>
)

export default Overview;
