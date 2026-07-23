'use client';

import React from 'react';

export default function AnalyticsDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Executive BI & Telemetry Analytics</h1>
            <p className="text-sm text-slate-400">ARR Resolution Rate, MTTR Metrics & Real-time ROI Calculator</p>
          </div>
          <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
            Export PDF Report
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Autonomous Resolution Rate (ARR)</p>
            <p className="text-4xl font-bold text-indigo-400">84.2%</p>
            <p className="text-xs text-emerald-400">Target: &gt;80.0% (Exceeded)</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Mean Time To Resolution (MTTR)</p>
            <p className="text-4xl font-bold text-white">42s</p>
            <p className="text-xs text-emerald-400">Target: &lt;60s (Met)</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Predicted CSAT Score</p>
            <p className="text-4xl font-bold text-emerald-400">4.85 / 5.0</p>
            <p className="text-xs text-slate-400">Based on 1,420 conversations</p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <h3 className="text-lg font-bold text-white">Outcome Billing Ledger & Cost Savings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
              <p className="text-xs text-slate-400">AI Resolution Cost ($0.50 / outcome)</p>
              <p className="text-2xl font-bold text-indigo-400">$71.00</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
              <p className="text-xs text-slate-400">Human Baseline Equivalent ($6.00 / ticket)</p>
              <p className="text-2xl font-bold text-slate-300">$852.00</p>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold flex justify-between items-center">
            <span>Net Monthly ROI Cost Savings Delivered</span>
            <span className="text-2xl">$781.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
