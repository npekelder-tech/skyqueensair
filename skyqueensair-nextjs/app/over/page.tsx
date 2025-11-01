import { ShieldCheck, Clock, Star } from "lucide-react";

function Badge({ Icon, title, text }: { Icon: any, title: string, text: string }) {
  return (
    <div className="flex gap-4 p-6 rounded-2xl bg-white/70 backdrop-blur shadow-sm border border-slate-200">
      <div className="shrink-0 p-3 rounded-xl bg-slate-900 text-white">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">{title}</h4>
        <p className="text-slate-600 text-sm mt-1">{text}</p>
      </div>
    </div>
  );
}

export default function Over() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Over SkyQueensAir</h1>
      <p className="mt-3 text-slate-600 max-w-2xl">
        Wij zijn een Nederlandse luchtvaartmaatschappij met focus op comfort, punctualiteit en service. Onze vloot bestaat uit stille, zuinige toestellen. 
      </p>

      <div id="duurzaamheid" className="grid md:grid-cols-3 gap-6 mt-10">
        <Badge Icon={ShieldCheck} title="Veilig & Betrouwbaar" text="EASA-gecertificeerd, moderne vloot en top-tier onderhoudsprogramma's." />
        <Badge Icon={Clock} title="Stipt op Tijd" text="Industrieleidende punctualiteit en realtime updates in uw app." />
        <Badge Icon={Star} title="Bekroonde Service" text="Gepersonaliseerde service, lokale crew en 24/7 support." />
      </div>

      <div id="voorwaarden" className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">Reisvoorwaarden</h2>
        <ul className="list-disc pl-6 text-slate-600 mt-3 space-y-1">
          <li>Economy: 8 kg handbagage + 23 kg ruimbagage</li>
          <li>Business: 2 × 32 kg ruimbagage</li>
          <li>Flex+ tickets: gratis omboeken tot 2 uur vóór vertrek (tariefsverschillen kunnen gelden)</li>
        </ul>
      </div>

      <div id="klantenservice" className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">Klantenservice</h2>
        <p className="text-slate-600 mt-2">Mail ons via <a className="underline" href="mailto:info@skyqueensair.com">info@skyqueensair.com</a> of bel +31 20 123 4567.</p>
      </div>
    </div>
  );
}
