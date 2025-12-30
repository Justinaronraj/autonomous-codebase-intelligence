import { Layers, Github } from 'lucide-react';

function Navbar({ onReset }) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-950/50 backdrop-blur-md border-b border-white/5 flex items-center z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
        <button
          onClick={onReset}
          className="flex items-center gap-2 group hover:opacity-80 transition-opacity"
        >
          <div className="p-1.5 bg-brand-purple/20 rounded-lg group-hover:bg-brand-purple/30 transition-colors">
            <Layers className="w-5 h-5 text-brand-purple" />
          </div>
          <span className="text-lg font-bold text-slate-100 tracking-tight">
            Autonomous Codebase Intelligence
          </span>
        </button>

        <div className="flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors hidden md:block">Docs</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors hidden md:block">About</a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            <Github className="w-5 h-5" />
            <span className="hidden md:inline">GitHub</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
