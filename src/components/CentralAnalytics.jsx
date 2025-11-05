import React from "react";

const CentralAnalytics = () => {
  const campaigns = [
    {
      status: "Active",
      recipients: "4,120",
      performance: "91%",
      revenue: "$2,340",
      date: "Nov 05, 2025",
      actions: "Track",
    },
    {
      status: "Sent",
      recipients: "2,890",
      performance: "86%",
      revenue: "$1,980",
      date: "Oct 30, 2025",
      actions: "View",
    },
    {
      status: "Scheduled",
      recipients: "1,950",
      performance: "—",
      revenue: "$0",
      date: "Nov 10, 2025",
      actions: "Edit",
    },
    {
      status: "Draft",
      recipients: "1,220",
      performance: "—",
      revenue: "$0",
      date: "Oct 14, 2025",
      actions: "Continue",
    },
  ];

  return (
    <div className="p-8 bg-white min-h-screen">
      {/* Card Container */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-slate-800">
            Campaigns Overview
          </h2>
          <input
            type="text"
            placeholder="🔍 Search campaigns..."
            className="border border-slate-300 bg-white rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none transition"
          />
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-slate-700 uppercase text-xs tracking-wider border-b border-slate-200">
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold">Recipients</th>
                <th className="py-3 px-4 font-semibold">Performance</th>
                <th className="py-3 px-4 font-semibold">Revenue</th>
                <th className="py-3 px-4 font-semibold">Date</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((item, index) => (
                <tr
                  key={index}
                  className="border-b last:border-none hover:bg-slate-50 transition-colors"
                >
                  <td
                    className={`py-3 px-4 font-medium ${
                      item.status === "Active"
                        ? "text-emerald-600"
                        : item.status === "Scheduled"
                        ? "text-amber-600"
                        : item.status === "Draft"
                        ? "text-slate-500"
                        : "text-sky-600"
                    }`}
                  >
                    {item.status}
                  </td>
                  <td className="py-3 px-4 text-slate-700">{item.recipients}</td>
                  <td className="py-3 px-4 text-slate-700">{item.performance}</td>
                  <td className="py-3 px-4 text-slate-700">{item.revenue}</td>
                  <td className="py-3 px-4 text-slate-700">{item.date}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-teal-600 font-medium hover:text-teal-800 hover:underline transition">
                      {item.actions}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-end mt-6 items-center space-x-2 text-sm">
          <button className="px-3 py-1 rounded-md border border-slate-300 hover:bg-slate-100">
            Previous
          </button>
          <button className="px-3 py-1 bg-teal-600 text-white rounded-md shadow-sm hover:bg-teal-700">
            1
          </button>
          <button className="px-3 py-1 rounded-md border border-slate-300 hover:bg-slate-100">
            2
          </button>
          <button className="px-3 py-1 rounded-md border border-slate-300 hover:bg-slate-100">
            3
          </button>
          <span className="px-2 text-slate-500">…</span>
          <button className="px-3 py-1 rounded-md border border-slate-300 hover:bg-slate-100">
            10
          </button>
          <button className="px-3 py-1 rounded-md border border-slate-300 hover:bg-slate-100">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CentralAnalytics;
