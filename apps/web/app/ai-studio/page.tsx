'use client';

import React, { useState } from 'react';

export default function AiStudioPage() {
  const [selectedPersona, setSelectedPersona] = useState('support');

  const employees = [
    { id: 'support', name: 'Alex — Customer Support Specialist', provider: 'Anthropic Claude 3.5 Sonnet', status: 'Active', latency: '420ms' },
    { id: 'sales', name: 'Jordan — Sales SDR Agent', provider: 'OpenAI o3-mini', status: 'Active', latency: '310ms' },
    { id: 'marketing', name: 'Taylor — Marketing Content Creator', provider: 'Google Gemini 2.0 Flash', status: 'Active', latency: '280ms' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">AI Studio & AI Employees Framework</h1>
            <p className="text-sm text-slate-400">LangGraph Cyclical State Machine & Dynamic Model Router</p>
          </div>
          <div className="flex gap-4">
            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              + Deploy AI Employee
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {employees.map((emp) => (
            <div
              key={emp.id}
              onClick={() => setSelectedPersona(emp.id)}
              className={`rounded-xl bg-slate-900 border p-6 space-y-4 cursor-pointer transition-all ${
                selectedPersona === emp.id ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-start">
                <p className="font-semibold text-white text-base">{emp.name}</p>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {emp.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">LLM Provider: <span className="text-indigo-400 font-medium">{emp.provider}</span></p>
              <p className="text-xs text-slate-500">P95 Turn Latency: {emp.latency}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
