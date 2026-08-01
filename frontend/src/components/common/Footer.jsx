import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Lock, Cpu } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-mono-bg border-t border-mono-border py-8 px-6 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left branding */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-white text-black font-extrabold flex items-center justify-center rounded-sm font-mono text-xs shadow-hard">
            C
          </div>
          <span className="text-sm font-bold tracking-tight text-white font-sans">
            CODEMANTHAN
          </span>
          <span className="text-xs text-mono-muted font-mono hidden sm:inline tracking-widest">
            | SCREENING & ASSESSMENT
          </span>
        </div>

        {/* Center links matching screenshots */}
        <div className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-mono-muted">
          <a href="#terms" className="hover:text-white transition-colors">
            TERMS
          </a>
          <a href="#gdpr" className="hover:text-white transition-colors">
            PRIVACY
          </a>
          <a href="#security" className="hover:text-white transition-colors">
            SECURITY
          </a>
        </div>

        {/* Right security indicators */}
        <div className="flex items-center gap-4 text-xs font-mono text-white">
          <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 border border-mono-border">
            <Lock className="w-3.5 h-3.5 text-mono-muted" />
            <span className="tracking-widest">SECURE SYSTEM</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-mono-border text-center text-[10px] font-mono text-mono-muted uppercase tracking-widest">
        © 2026 CODEMANTHAN SCREENING PLATFORM. ENGINEERED FOR ABSOLUTE TRANSPARENCY.
      </div>
    </footer>
  );
};

export default Footer;
