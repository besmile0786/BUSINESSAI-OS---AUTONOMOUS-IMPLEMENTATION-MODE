'use client';

import React, { useState } from 'react';

export default function CrmDashboardPage() {
  const [search, setSearch] = useState('');

  const contacts = [
    { id: 'cnt_1', name: 'Sarah Connor', email: 'sarah.connor@cyberdyne.com', company: 'Cyberdyne Systems', ltv: '$1,500.00', status: 'Active' },
    { id: 'cnt_2', name: 'John Doe', email: 'john.doe@acme.com', company: 'Acme Corp', ltv: '$8,400.00', status: 'VIP' },
    { id: 'cnt_3', name: 'Alex Mercer', email: 'alex.mercer@gentek.com', company: 'Gentek Bio', ltv: '$3,200.00', status: 'Prospect' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Enterprise CRM 360</h1>
            <p className="text-sm text-slate-400">Customer Identity, Opportunities & LTV Management</p>
          </div>
          <div className="flex gap-4">
            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              + New Contact
            </button>
            <button className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800">
              Export CSV
            </button>
          </div>
        </header>

        <div className="flex items-center justify-between gap-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contacts, emails, companies..."
            className="w-full max-w-md rounded-lg bg-slate-900 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950/50 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Company</th>
                <th className="px-6 py-4 font-semibold">Lifetime Value</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {contacts.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/40 transition-colors cursor-pointer">
                  <td className="px-6 py-4 font-medium text-white">{c.name}</td>
                  <td className="px-6 py-4 text-slate-400">{c.email}</td>
                  <td className="px-6 py-4 text-slate-300">{c.company}</td>
                  <td className="px-6 py-4 text-emerald-400 font-semibold">{c.ltv}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
