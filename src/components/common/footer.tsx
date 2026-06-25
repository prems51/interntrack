import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white border-t border-slate-100 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
          <span>
            Built by{" "}
            <span className="font-semibold text-slate-800">PremRaj Singh</span>
          </span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <a
            href="mailto:your-email@example.com"
            className="inline-flex items-center gap-1.5 hover:text-slate-800 transition-colors duration-150"
          >
            <Mail size={14} />
            <span>prem.s244001@gmail.com</span>
          </a>
        </div>

        <a
          href="https://digitalheroesco.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-full transition-all duration-150 shadow-sm cursor-pointer"
        >
          <span>Built for Digital Heroes</span>
          <ArrowUpRight size={14} className="text-slate-400" />
        </a>
      </div>
    </footer>
  );
};
