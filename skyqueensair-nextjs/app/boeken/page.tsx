'use client';
import { useState } from "react";

const routes = [
  { from: 'AMS', to: 'BCN', price: 99 },
  { from: 'AMS', to: 'JFK', price: 399 },
  { from: 'AMS', to: 'DXB', price: 349 },
  { from: 'AMS', to: 'LHR', price: 69 }
];

export default function BoekenPage() {
  const [q, setQ] = useState('');

  const filtered = routes.filter(r =>
    `${r.from}-${r.to}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Boek je vlucht</h1>
      <p className="text-slate-600 mt-2">Zoek een route en klik om te boeken.</p>

      <div className="mt-6 flex gap-2 max-w-xl">
        <input value={q} onChange={e=>setQ(e.target.value)} className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300" placeholder="Zoek op route (bijv. AMS-JFK)" />
        <button className="px-4 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Zoek</button>
      </div>

      <div className="mt-8 border border-slate-200 rounded-2xl overflow-hidden bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3">Vertrek</th>
              <th className="px-4 py-3">Bestemming</th>
              <th className="px-4 py-3">Vanaf</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i} className="border-t">
                <td className="px-4 py-3">{r.from}</td>
                <td className="px-4 py-3">{r.to}</td>
                <td className="px-4 py-3 font-semibold">€ {r.price}</td>
                <td className="px-4 py-3"><button className="px-3 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Boek nu</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
