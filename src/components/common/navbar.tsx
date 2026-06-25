import React from "react";
import { Plus } from "lucide-react";

interface NavbarProps {
  onAddClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onAddClick }) => {
  return (
    <header className="h-[72px] bg-white border-b border-slate-100 sticky top-0 z-40 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-xl tracking-tight text-slate-900">
              Intern<span className="text-blue-600">Track</span>
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1" />
          </div>
          <span className="text-[11px] text-slate-400 font-medium tracking-wide">
            Track every application.
          </span>
        </div>

        <button
          onClick={onAddClick}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md transition-all duration-150 shadow-sm shadow-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
        >
          <Plus size={16} />
          <span>Add Application</span>
        </button>
      </div>
    </header>
  );
};
