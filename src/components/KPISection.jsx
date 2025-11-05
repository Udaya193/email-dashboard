import React from "react";

const metrics = [
  { title: "Active Subscribers", value: "15,980", change: "+6.2%" },
  { title: "Revenue Generated", value: "$31,750", change: "+10.5%" },
  { title: "Text Campaigns", value: "42", change: "+3.4%" },
  { title: "Average Open Rate", value: "71%", change: "+2.8%" },
  { title: "Bounce Rate", value: "1.3%", change: "-0.5%" },
];

const KPISection = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 px-8 py-6 bg-slate-50">
      {metrics.map((item, i) => (
        <div
          key={i}
          className="bg-gradient-to-br from-white to-teal-50 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 p-5 flex flex-col items-start"
        >
          {/* KPI Title */}
          <h2 className="text-slate-500 text-sm font-medium tracking-wide">
            {item.title}
          </h2>

          {/* KPI Value */}
          <div className="text-3xl font-semibold text-slate-800 mt-2">
            {item.value}
          </div>

          {/* Change Indicator */}
          <span
            className={`mt-2 inline-flex items-center text-sm font-semibold ${
              item.change.includes("-") ? "text-rose-500" : "text-emerald-600"
            }`}
          >
            {item.change.includes("-") ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 13l-5 5m0 0l-5-5m5 5V6"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 11l5-5m0 0l5 5m-5-5v13"
                />
              </svg>
            )}
            {item.change}
          </span>

          {/* Divider bar */}
          <div className="w-full h-1 mt-4 rounded-full bg-slate-100">
            <div
              className={`h-1 rounded-full ${
                item.change.includes("-") ? "bg-rose-400" : "bg-emerald-500"
              }`}
              style={{
                width: item.change.includes("%")
                  ? `${Math.min(Math.abs(parseFloat(item.change)), 100)}%`
                  : "50%",
              }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPISection;

