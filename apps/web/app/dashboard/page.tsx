'use client';

import React from 'react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Workspace Overview</h1>
            <p className="text-sm text-slate-400">BusinessAI OS — Enterprise System of Agency</p>
          </div>
          <div className="flex gap-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              System Online
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">ARR Resolution Rate</p>
            <p className="text-3xl font-bold text-indigo-400">84.2%</p>
            <p className="text-xs text-emerald-400">+2.4% from last week</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Mean Time To Resolution</p>
            <p className="text-3xl font-bold text-white">42s</p>
            <p className="text-xs text-emerald-400">Sub-60s target met</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Predicted CSAT</p>
            <p className="text-3xl font-bold text-emerald-400">4.85 / 5.0</p>
            <p className="text-xs text-slate-400">Based on 1,420 conversations</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Monthly ROI Savings</p>
            <p className="text-3xl font-bold text-emerald-400">$781.00</p>
            <p className="text-xs text-slate-400">$0.50 AI vs $6.00 Human baseline</p>
          </div>
        </div>
      </div>
    </div>
  );
}
