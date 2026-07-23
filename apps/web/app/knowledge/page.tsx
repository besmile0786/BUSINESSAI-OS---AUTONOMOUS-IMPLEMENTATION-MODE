'use client';

import React, { useState } from 'react';

export default function KnowledgePage() {
  const [query, setQuery] = useState('');

  const documents = [
    { id: 'doc_1', title: 'Return & Refund Policy 2026', format: 'PDF', chunks: 14, status: 'Indexed', updated: '2 hours ago' },
    { id: 'doc_2', title: 'Enterprise SLA Documentation', format: 'DOCX', chunks: 28, status: 'Indexed', updated: '1 day ago' },
    { id: 'doc_3', title: 'Shopify Integration Setup Guide', format: 'MD', chunks: 8, status: 'Indexed', updated: '3 days ago' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Knowledge Hub & Hybrid RAG</h1>
            <p className="text-sm text-slate-400">Qdrant HNSW Vector Search, Web Crawling & Document Ingestion</p>
          </div>
          <div className="flex gap-4">
            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              + Upload Document
            </button>
            <button className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800">
              Crawl URL
            </button>
          </div>
        </header>

        <div className="space-y-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Hybrid RAG Retrieval Query Test
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. What is the return policy window for enterprise orders?"
              className="w-full rounded-lg bg-slate-900 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors">
              Search RAG
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950/50 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Document Title</th>
                <th className="px-6 py-4 font-semibold">Format</th>
                <th className="px-6 py-4 font-semibold">Chunks</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Last Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-800/40 transition-colors cursor-pointer">
                  <td className="px-6 py-4 font-medium text-white">{doc.title}</td>
                  <td className="px-6 py-4"><span className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-300">{doc.format}</span></td>
                  <td className="px-6 py-4 text-indigo-400 font-bold">{doc.chunks} Chunks</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{doc.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
