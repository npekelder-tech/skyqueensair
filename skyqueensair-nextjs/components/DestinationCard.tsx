import Image from "next/image";

export function DestinationCard({ d }: { d: any }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md">
      <div className="relative h-52">
        <Image src={d.img} alt={`${d.city}, ${d.country}`} fill className="object-cover group-hover:scale-[1.03] transition-transform" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 text-white">
          <p className="font-semibold text-lg">{d.city}</p>
          <p className="text-xs opacity-90">{d.country}</p>
        </div>
      </div>
      <div className="p-4 flex items-center justify-between">
        <span className="text-slate-500 text-sm">Retour vanaf</span>
        <span className="font-semibold text-slate-900">€ {d.price}</span>
      </div>
      <div className="px-4 pb-4">
        <button className="w-full py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Boek deze vlucht</button>
      </div>
    </div>
  );
}
