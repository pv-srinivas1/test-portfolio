import React from 'react';
import { portfolioData } from './portfolioData';

export default function App() {
  const p = portfolioData;
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 sm:p-12 max-w-5xl mx-auto space-y-12">
      <header className="flex justify-between items-center border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">{p.full_name}</h1>
          <p className="text-blue-400 font-medium">{p.headline}</p>
        </div>
        {p.contact_email && (
          <a href={"mailto:" + p.contact_email} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition">
            Contact
          </a>
        )}
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">About Me</h2>
        <p className="text-slate-300 leading-relaxed">{p.bio}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {p.skills.map((s, idx) => (
            <span key={idx} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-md text-xs font-semibold text-slate-200">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {p.projects.map((proj, idx) => (
            <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-white">{proj.title}</h3>
              <p className="text-sm text-slate-300">{proj.description}</p>
              <div className="flex gap-2">
                {proj.technologies?.map((t, i) => (
                  <span key={i} className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
        Created on Campustry &middot; Rayalaseema, Andhra Pradesh, India
      </footer>
    </div>
  );
}
