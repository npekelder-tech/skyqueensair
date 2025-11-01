'use client';
import { useState } from "react";

export function BookingWidget() {
  const [from, setFrom] = useState('AMS');
  const [to, setTo] = useState('BCN');
  const [depart, setDepart] = useState('');
  const [ret, setRet] = useState('');
  const [pax, setPax] = useState(1);

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-3 p-3 sm:p-4 rounded-2xl bg-white/90 backdrop-blur border border-slate-200 shadow-sm">
      <input className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300" placeholder="Vertrek (bijv. AMS)" value={from} onChange={e=>setFrom(e.target.value.toUpperCase())} />
      <input className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300" placeholder="Bestemming (bijv. BCN)" value={to} onChange={e=>setTo(e.target.value.toUpperCase())} />
      <input type="date" className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300" value={depart} onChange={e=>setDepart(e.target.value)} />
      <input type="date" className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300" value={ret} onChange={e=>setRet(e.target.value)} />
      <div className="flex gap-2">
        <input type="number" min={1} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300" placeholder="Reizigers" value={pax} onChange={e=>setPax(parseInt(e.target.value||'1'))} />
        <button className="px-4 whitespace-nowrap rounded-xl bg-slate-900 text-white hover:bg-slate-800">Zoek</button>
      </div>
    </div>
  );
}
