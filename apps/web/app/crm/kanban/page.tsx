'use client';

import React from 'react';

export default function PipelineKanbanPage() {
  const columns = [
    { title: 'Lead Qualification', count: 4, value: '$42,000' },
    { title: 'Meeting Scheduled', count: 2, value: '$28,000' },
    { title: 'Proposal Sent', count: 3, value: '$95,000' },
    { title: 'Closed Won', count: 6, value: '$184,000' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Sales Pipeline Kanban</h1>
            <p className="text-sm text-slate-400">Opportunity Deal Stages & Forecast Pipeline</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {columns.map((col, idx) => (
            <div key={idx} className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-300">{col.title}</span>
                <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">{col.count}</span>
              </div>
              <p className="text-xs text-emerald-400 font-medium">Pipeline: {col.value}</p>
              <div className="space-y-3">
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-3 space-y-1 hover:border-indigo-500/50 transition-colors cursor-pointer">
                  <p className="text-sm font-semibold text-white">Acme Corp Enterprise OS</p>
                  <p className="text-xs text-emerald-400 font-bold">$24,000/yr</p>
                  <p className="text-xs text-slate-500">Contact: John Doe</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
