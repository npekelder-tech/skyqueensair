'use client';
import Link from "next/link";
import { Plane } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkCls = (href: string) =>
    `px-3 py-2 rounded-xl text-sm ${pathname===href ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`;

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-900 text-white"><Plane className="w-5 h-5" /></div>
            <Link href="/" className="font-bold text-slate-900">SkyQueensAir</Link>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            <Link href="/" className={linkCls('/')}>Home</Link>
            <Link href="/boeken" className={linkCls('/boeken')}>Boeken</Link>
            <Link href="/over" className={linkCls('/over')}>Over ons</Link>
          </nav>
          <button onClick={()=>setOpen(!open)} className="md:hidden px-3 py-2 rounded-xl border border-slate-300 text-sm">Menu</button>
        </div>
        {open && (
          <div className="md:hidden pb-3 flex flex-col gap-2">
            <Link href="/" className={linkCls('/')}>Home</Link>
            <Link href="/boeken" className={linkCls('/boeken')}>Boeken</Link>
            <Link href="/over" className={linkCls('/over')}>Over ons</Link>
          </div>
        )}
      </div>
    </header>
  );
}
