import React from "react";

export default function Sidebar() {
  const menuItems = [
    "Dashboard",
    "Email Lists",
    "Email Accounts",
    "Email Campaign",
    "Analytics",
    "Master List",
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 shadow-sm h-screen flex flex-col fixed left-0 top-0">
      {/* Brand Name */}
      <div className="text-2xl font-bold text-teal-600 px-6 py-6 border-b border-slate-200 bg-white shadow-sm">
       Mydesk 
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-4 space-y-1">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`px-6 py-3 mx-2 rounded-lg text-sm font-medium flex items-center transition-all duration-200 cursor-pointer
              ${
                item === "Home"
                  ? "bg-slate-100 text-teal-700 shadow-sm"
                  : "text-slate-700 hover:bg-slate-50 hover:text-teal-600"
              }`}
          >
            {/* Active item accent line */}
            {item === "Home" && (
              <div className="w-1.5 h-5 bg-teal-600 rounded-full mr-3"></div>
            )}
            {item}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="text-xs text-slate-500 px-6 py-4 border-t border-slate-200">
        © 2025 <span className="font-semibold text-teal-600">Mailify Pro</span>
      </div>
    </div>
  );
}
