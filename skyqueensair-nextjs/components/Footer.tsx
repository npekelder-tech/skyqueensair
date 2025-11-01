import { Globe2, Mail, MapPin, Phone, Plane } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-slate-900 text-white"><Plane className="w-5 h-5" /></div>
            <span className="font-bold">SkyQueensAir</span>
          </div>
          <p className="text-slate-600 text-sm mt-3">Wereldwijd netwerk. Nederlandse service. Sinds 2025.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Maatschappij</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><a href="/over">Over ons</a></li>
            <li><a href="/over#duurzaamheid">Duurzaamheid</a></li>
            <li><a href="/over#carriere">Carrières</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Hulp</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><a href="/over#klantenservice">Klantenservice</a></li>
            <li><a href="/over#voorwaarden">Reisvoorwaarden</a></li>
            <li><a href="/over#faq">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4"/> +31 20 123 4567</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4"/> info@skyqueensair.com</li>
            <li className="flex items-center gap-2"><Globe2 className="w-4 h-4"/> www.skyqueensair.com</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Schiphol, Nederland</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 pb-8">© {new Date().getFullYear()} SkyQueensAir. Alle rechten voorbehouden.</div>
    </footer>
  );
}
