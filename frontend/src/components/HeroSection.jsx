import React, { useState } from 'react';
import { ArrowRight, Search, Code2, ShieldCheck, Zap } from 'lucide-react';

const HeroSection = ({ repoUrl, setRepoUrl, onAnalyze, isAnalyzing }) => {
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!repoUrl.trim()) {
            setError('Please enter a valid GitHub URL');
            return;
        }
        setError('');
        onAnalyze();
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center animate-fade-in">
            <div className="bg-brand-purple/10 border border-brand-purple/20 p-3 rounded-2xl mt-20 mb-8 animate-float">
                <Code2 className="w-12 h-12 text-brand-purple" />
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
                Understand Any Codebase Instantly
            </h1>

            <p className="text-xl text-slate-400 mb-12 max-w-2xl text-balance">
                Paste a GitHub repository and get architecture diagram, documentation, and onboarding guide in seconds.
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-2xl relative mb-8">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-500 group-focus-within:text-brand-purple transition-colors" />
                    </div>
                    <input
                        type="text"
                        className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none text-slate-100 placeholder-slate-500 transition-all text-lg shadow-xl"
                        placeholder="https://github.com/username/repository"
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        disabled={isAnalyzing}
                    />
                </div>

                {error && <p className="text-red-400 text-sm mt-2 text-left ml-2">{error}</p>}

                <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="mt-6 w-full py-4 bg-brand-purple hover:bg-brand-purple-hover text-white rounded-xl font-semibold text-lg shadow-lg shadow-brand-purple/25 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isAnalyzing ? (
                        <>Analyzing Repository...</>
                    ) : (
                        <>Analyze Repository <ArrowRight className="w-5 h-5" /></>
                    )}
                </button>
            </form>

            <div className="flex gap-6 mt-8 text-sm font-medium text-slate-500">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Secure
                </div>
                <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    Async
                </div>
                <div className="flex items-center gap-2">
                    <span>⚡ AI Powered</span>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
