'use client';

import React, { useState } from 'react';

export default function UnifiedInboxPage() {
  const [selectedThread, setSelectedThread] = useState('cnv_1');

  const threads = [
    { id: 'cnv_1', customer: 'Sarah Connor', channel: 'WhatsApp', snippet: 'Can I check my order status for #ORD-10492?', time: '2m ago', unread: true },
    { id: 'cnv_2', customer: 'John Doe', channel: 'Live Chat', snippet: 'I would like a quote for enterprise team seats.', time: '14m ago', unread: false },
    { id: 'cnv_3', customer: 'Alex Mercer', channel: 'Email', snippet: 'Question regarding custom SSL domain routing.', time: '1h ago', unread: false },
  ];

  return (
    <div className="h-screen bg-slate-950 text-white flex flex-col overflow-hidden">
      <header className="flex justify-between items-center px-6 py-4 border-b border-slate-800 bg-slate-900">
        <div>
          <h1 className="text-xl font-bold text-white">Omnichannel Unified Inbox</h1>
          <p className="text-xs text-slate-400">Live Chat, WhatsApp, Email, Facebook Messenger & WebSockets Stream</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded-lg bg-red-600/10 border border-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-600/20 transition-colors">
            ⚡ 1-Click Human Takeover (<100ms)
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Pane 1: Thread List */}
        <div className="w-80 border-r border-slate-800 bg-slate-900/50 flex flex-col">
          <div className="p-3 border-b border-slate-800">
            <input
              type="text"
              placeholder="Filter threads..."
              className="w-full rounded-md bg-slate-950 border border-slate-800 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
            {threads.map((t) => (
              <div
                key={t.id}
                onClick={() => setSelectedThread(t.id)}
                className={`p-4 cursor-pointer transition-colors ${
                  selectedThread === t.id ? 'bg-indigo-600/10 border-l-4 border-indigo-500' : 'hover:bg-slate-800/40'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <p className="text-sm font-semibold text-white">{t.customer}</p>
                  <span className="text-[10px] text-slate-500">{t.time}</span>
                </div>
                <p className="text-xs text-slate-400 truncate">{t.snippet}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-indigo-400 font-medium">{t.channel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pane 2: Conversation View */}
        <div className="flex-1 flex flex-col bg-slate-950">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/30">
            <div>
              <p className="text-sm font-bold text-white">Sarah Connor</p>
              <p className="text-xs text-slate-400">WhatsApp (+1 555-0192) • LTV: $1,500.00</p>
            </div>
          </div>
          <div className="flex-1 p-6 space-y-4 overflow-y-auto">
            <div className="flex justify-start">
              <div className="max-w-md rounded-2xl rounded-tl-none bg-slate-900 border border-slate-800 p-4 text-xs text-slate-200">
                Can I check my order status for #ORD-10492?
              </div>
            </div>
            <div className="flex justify-end">
              <div className="max-w-md rounded-2xl rounded-tr-none bg-indigo-600 p-4 text-xs text-white shadow-lg shadow-indigo-600/20">
                Hello Sarah! Your order #ORD-10492 has been shipped and is currently in transit via FedEx (Tracking: #FX-88192). Expected delivery: Tomorrow.
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-slate-800 bg-slate-900/30 flex gap-3">
            <input
              type="text"
              placeholder="Type message or click Copilot draft..."
              className="flex-1 rounded-lg bg-slate-900 border border-slate-800 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
            <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500">
              Send Message
            </button>
          </div>
        </div>

        {/* Pane 3: Copilot & Customer 360 */}
        <div className="w-80 border-l border-slate-800 bg-slate-900/50 p-4 space-y-6">
          <div>
            <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3">AI Copilot Suggestions</h3>
            <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 text-xs space-y-2">
              <p className="text-slate-300 font-medium">Suggested Reply:</p>
              <p className="text-slate-400 italic">"Standard shipping takes 3-5 business days. Your package will arrive by tomorrow afternoon."</p>
              <button className="w-full rounded bg-indigo-600/20 border border-indigo-500/30 py-1.5 text-indigo-400 font-semibold hover:bg-indigo-600/30">
                Apply Copilot Draft
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
