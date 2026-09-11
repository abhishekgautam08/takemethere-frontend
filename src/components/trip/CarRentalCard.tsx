'use client';

import { CarRental } from '@/types';
import { Car, Phone, ExternalLink, ShieldCheck } from 'lucide-react';

interface CarRentalCardProps {
  rentals?: CarRental[];
}

export function CarRentalCard({ rentals }: CarRentalCardProps) {
  if (!rentals || rentals.length === 0) return null;

  return (
    <div className="p-6 rounded-3xl border border-blue-500/30 bg-[#070e20]/90 backdrop-blur-2xl mb-8 shadow-[0_20px_45px_rgba(0,0,0,0.6),0_0_25px_rgba(59,130,246,0.12)]">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
          <Car className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-black text-base text-white tracking-tight">
            Recommended Car Rentals & City Cabs
          </h4>
          <p className="text-xs text-slate-400 font-medium">
            Verified self-drive cars, family sedans, SUVs, and full-day chauffeur services
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {rentals.map((rental) => (
          <div
            key={rental.id || rental.name}
            className="p-4 rounded-2xl bg-[#050a17] border border-white/[0.07] flex flex-col justify-between hover:border-blue-500/50 hover:bg-[#0a1533] transition-all shadow-[0_10px_25px_rgba(0,0,0,0.5)] group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h5 className="font-extrabold text-xs text-white truncate group-hover:text-blue-300 transition-colors">
                  {rental.name}
                </h5>
                <span className="text-[10px] font-bold text-blue-400 flex items-center gap-0.5 flex-shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  Verified
                </span>
              </div>

              {rental.localityBadge && (
                <div className="mb-2">
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {rental.localityBadge}
                  </span>
                </div>
              )}

              <p className="text-[11px] text-slate-400 line-clamp-1 mb-3 leading-relaxed font-medium">
                {rental.address}
              </p>

              {rental.typesAvailable && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {rental.typesAvailable.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-900 text-blue-200 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[11px]">
              {rental.phone ? (
                <a
                  href={`tel:${rental.phone}`}
                  className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5"
                >
                  <Phone className="w-3 h-3 text-emerald-400" />
                  <span className="truncate">{rental.phone}</span>
                </a>
              ) : (
                <span className="text-slate-500 font-medium">Self-Drive / Cab</span>
              )}

              {rental.mapsUrl && (
                <a
                  href={rental.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1"
                >
                  <span>Map</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
