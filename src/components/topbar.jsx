import React from "react";

const TopBar = () => {
  return (
    <div className="w-full bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-8 py-4">
      {/* Left: Dashboard Title */}
      <div className="text-lg font-semibold text-slate-800 tracking-wide">
        Analytics Dashboard
      </div>

      {/* Center: Welcome Message */}
      <div className="text-sm sm:text-md text-slate-600">
        Welcome back,{" "}
        <span className="font-semibold text-teal-600 hover:text-teal-700 transition-colors">
          Udaya
        </span>
      </div>

      {/* Right: System Status */}
      <div className="flex items-center space-x-4 bg-slate-50 rounded-xl px-4 py-2 border border-slate-200">
        <div className="flex items-center">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 mr-2"></span>
          <span className="text-sm text-slate-700">All systems running</span>
        </div>
        <div className="text-sm text-slate-500 border-l border-slate-300 pl-3">
          +6 | 18 modules online
        </div>
      </div>
    </div>
  );
};

export default TopBar;
