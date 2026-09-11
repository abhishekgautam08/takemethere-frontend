'use client';

import { BikeRental } from '@/types';
import { Bike, Star, Phone, ExternalLink } from 'lucide-react';

interface BikeRentalCardProps {
  rentals?: BikeRental[];
}

export function BikeRentalCard({ rentals }: BikeRentalCardProps) {
  if (!rentals || rentals.length === 0) return null;

  return (
    <div className="p-6 rounded-3xl border border-cyan-500/30 bg-[#071322]/90 backdrop-blur-2xl mb-8 shadow-[0_20px_45px_rgba(0,0,0,0.6),0_0_25px_rgba(6,182,212,0.12)]">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-black text-base text-white tracking-tight">
              Recommended Bike & Scooter Rentals
            </h4>
            <p className="text-xs text-slate-400 font-medium">
              Verified local two-wheeler rental hubs near the main transit corridors
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rentals.map((rental) => (
          <div
            key={rental.id}
            className="p-4 rounded-2xl bg-[#050c18] border border-white/[0.07] flex flex-col justify-between hover:border-cyan-500/50 hover:bg-[#09152b] transition-all shadow-[0_10px_25px_rgba(0,0,0,0.5)] group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h5 className="font-extrabold text-xs text-white truncate group-hover:text-cyan-300 transition-colors">
                  {rental.name}
                </h5>
                {rental.rating && (
                  <span className="text-[11px] font-black text-amber-400 flex items-center gap-0.5 flex-shrink-0">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {rental.rating}
                  </span>
                )}
              </div>

              {rental.localityBadge && (
                <div className="mb-2">
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {rental.localityBadge}
                  </span>
                </div>
              )}

              <p className="text-[11px] text-slate-400 truncate mb-3 leading-relaxed font-medium">
                {rental.address}
              </p>

              {rental.typesAvailable && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {rental.typesAvailable.map((type) => (
                    <span
                      key={type}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-900 text-cyan-300 border border-white/5"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[11px]">
              {rental.phone ? (
                <a
                  href={`tel:${rental.phone}`}
                  className="text-slate-300 hover:text-cyan-300 font-mono font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3 h-3 text-cyan-400" />
                  <span>{rental.phone}</span>
                </a>
              ) : (
                <span className="text-slate-500 font-medium">Walk-in available</span>
              )}

              {rental.mapsUrl && (
                <a
                  href={rental.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1"
                >
                  <span>Directions</span>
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
