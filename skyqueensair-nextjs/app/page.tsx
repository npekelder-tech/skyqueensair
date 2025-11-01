'use client';
import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { BookingWidget } from "@/components/BookingWidget";
import { DestinationCard } from "@/components/DestinationCard";

const destinations = [
  { city: 'Amsterdam', country: 'Nederland', img: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=1974&auto=format&fit=crop', price: 79 },
  { city: 'Barcelona', country: 'Spanje', img: 'https://images.unsplash.com/photo-1464790719320-516ecd75af6c?q=80&w=1974&auto=format&fit=crop', price: 99 },
  { city: 'New York', country: 'Verenigde Staten', img: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=2070&auto=format&fit=crop', price: 399 },
  { city: 'Dubai', country: 'VAE', img: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=1974&auto=format&fit=crop', price: 349 }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
            alt="Vliegtuig in de lucht"
            fill
            className="object-cover opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-100/70 via-white/60 to-white" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-slate-200 text-xs text-slate-600 mb-4">
              <Star className="w-4 h-4" /> Premium comfort & service
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Vlieg verder. Vlieg slimmer. Vlieg met SkyQueensAir.
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl">
              Ontdek wereldwijde bestemmingen met flexibele tickets, moderne toestellen en bekroonde service. Boek in minuten en vertrek met vertrouwen.
            </p>
          </motion.div>
          <BookingWidget />
        </div>
      </section>

      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Populaire bestemmingen</h2>
            <a href="/boeken" className="text-sm text-slate-600 hover:text-slate-900">Bekijk alle routes →</a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((d) => <DestinationCard key={d.city} d={d} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
