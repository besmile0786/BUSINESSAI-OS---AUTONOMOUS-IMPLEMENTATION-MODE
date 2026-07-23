'use client';

import React from 'react';

export default function MarketplacePage() {
  const plugins = [
    { id: 'shopify', name: 'Shopify OAuth Connector', category: 'E-Commerce', status: 'Installed', desc: '1-Click Order lookup, inventory check & refund tools' },
    { id: 'stripe', name: 'Stripe Billing Ledger', category: 'Finance', status: 'Installed', desc: 'Outcome resolution metering & automated invoice sync' },
    { id: 'meta', name: 'Meta Cloud WhatsApp API', category: 'Messaging', status: 'Installed', desc: 'Bi-directional WhatsApp Business messaging ingress' },
    { id: 'google', name: 'Google Calendar & Gmail', category: 'Productivity', status: 'Available', desc: 'Schedule meetings & sync team email threads' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">App Store & Integration Marketplace</h1>
            <p className="text-sm text-slate-400">1-Click Recipes, Native OAuth Connectors & Anthropic MCP Servers</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plugins.map((plugin) => (
            <div key={plugin.id} className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4 hover:border-indigo-500/50 transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-white">{plugin.name}</h3>
                  <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">{plugin.category}</span>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  plugin.status === 'Installed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
                }`}>
                  {plugin.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">{plugin.desc}</p>
              <div className="pt-2 flex gap-3">
                {plugin.status === 'Installed' ? (
                  <button className="rounded-lg border border-slate-800 bg-slate-950 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800">
                    Configure Integration
                  </button>
                ) : (
                  <button className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500">
                    1-Click Install
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
