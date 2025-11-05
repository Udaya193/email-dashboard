import React from "react";
import Sidebar from "./sidebar";
import TopBar from "./topbar";
import KPISection from "./KPISection";
import CentralAnalytics from "./CentralAnalytics";

const Dashboard = () => {
  return (
    <div className="flex bg-slate-50 min-h-screen text-slate-800">
      {/* Sidebar (kept import same) */}
      <Sidebar />

      {/* Main Content Area (responsive: sidebar collapses visually on small screens) */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Top Bar wrapper */}
        <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-sm border-b border-slate-200 shadow-sm">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <TopBar />
          </div>
        </div>

        {/* Page content */}
        <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* KPI Row */}
          <section>
            <div className="rounded-2xl bg-white p-4 md:p-6 shadow-sm border border-slate-100">
              <KPISection />
            </div>
          </section>

          {/* Two-column main area: left = analytics table, right = quick actions + recent campaigns */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Main analytics (takes 2/3 on large screens) */}
            <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-md border border-slate-200">
              {/* CentralAnalytics renders the campaigns table */}
              <CentralAnalytics />
            </div>

            {/* Right: Quick actions + Recent campaigns */}
            <aside className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
              {/* Quick Actions */}
              <div>
                <h4 className="text-sm font-semibold text-slate-800 mb-3">
                  Quick Actions
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 p-3 rounded-lg bg-teal-50 border border-teal-100 text-teal-700 text-sm font-medium hover:shadow-sm transition">
                    {/* icon (inline) */}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Create Campaign
                  </button>

                  <button className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-50 border border-slate-100 text-slate-700 text-sm font-medium hover:shadow-sm transition">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
                    </svg>
                    Browse Templates
                  </button>

                  <button className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-50 border border-slate-100 text-slate-700 text-sm font-medium hover:shadow-sm transition">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                    View Analytics
                  </button>

                  <button className="flex items-center justify-center gap-2 p-3 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h8m-8 4h6" />
                    </svg>
                    Segment Lists
                  </button>
                </div>
              </div>

              {/* Recent Campaigns */}
              <div>
                <h4 className="text-sm font-semibold text-slate-800 mb-3">
                  Recent Campaigns
                </h4>

                <ul className="space-y-3">
                  <li className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-slate-800">Summer Sale</div>
                      <div className="text-xs text-slate-500">Sent • 2,340 recipients</div>
                    </div>
                    <div className="text-sm text-emerald-600 font-semibold">92%</div>
                  </li>

                  <li className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-slate-800">Weekly Digest</div>
                      <div className="text-xs text-slate-500">Scheduled • 1,870 recipients</div>
                    </div>
                    <div className="text-sm text-amber-600 font-semibold">—</div>
                  </li>

                  <li className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-slate-800">Automation Test</div>
                      <div className="text-xs text-slate-500">Draft • 980 recipients</div>
                    </div>
                    <div className="text-sm text-slate-500 font-semibold">—</div>
                  </li>
                </ul>

                <div className="mt-4 text-xs text-slate-500">
                  Last updated: <span className="font-medium text-slate-700">Nov 05, 2025</span>
                </div>
              </div>

              {/* Small footer action */}
              <div className="pt-2 border-t border-slate-100">
                <button className="w-full text-sm py-2 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition">
                  Manage Campaigns
                </button>
              </div>
            </aside>
          </section>

          {/* Bottom area: compact summary row */}
          <section>
            <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm text-slate-500">Total revenue (30 days)</div>
                <div className="text-2xl font-semibold text-slate-900 mt-1">$45,120</div>
              </div>

              <div>
                <div className="text-sm text-slate-500">Active subscribers</div>
                <div className="text-2xl font-semibold text-slate-900 mt-1">12,450</div>
              </div>

              <div>
                <div className="text-sm text-slate-500">Avg. open rate</div>
                <div className="text-2xl font-semibold text-slate-900 mt-1">68%</div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
