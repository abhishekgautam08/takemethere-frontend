'use client';

import { useState } from 'react';
import { Hotel } from '@/types';
import { Hotel as HotelIcon, Star, ExternalLink, RefreshCw } from 'lucide-react';

interface HotelRecommendationCardProps {
  hotels?: Hotel[];
  destinationName: string;
}

export function HotelRecommendationCard({ hotels, destinationName }: HotelRecommendationCardProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);

  if (!hotels || hotels.length === 0) return null;

  const pageSize = 4;
  const total = hotels.length;

  const handleRefresh = () => {
    setIsRotating(true);
    setStartIndex((prev) => (prev + pageSize) % total);
    setTimeout(() => setIsRotating(false), 400);
  };

  const displayedHotels = [];
  for (let i = 0; i < Math.min(pageSize, total); i++) {
    displayedHotels.push(hotels[(startIndex + i) % total]);
  }

  return (
    <div className="p-6 rounded-3xl border border-purple-500/30 bg-[#0d091e]/90 backdrop-blur-2xl mb-8 shadow-[0_20px_45px_rgba(0,0,0,0.6),0_0_25px_rgba(168,85,247,0.12)]">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
            <HotelIcon className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-black text-base text-white tracking-tight">
              Recommended Hotels & Stays in {destinationName}
            </h4>
            <p className="text-xs text-slate-400 font-medium">
              Top verified accommodations near primary sightseeing attractions
            </p>
          </div>
        </div>

        {total > pageSize && (
          <button
            type="button"
            onClick={handleRefresh}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-500/40 text-purple-200 text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
            <span>Refresh Stays</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayedHotels.map((hotel, idx) => (
          <div
            key={`${hotel.id || hotel.name}-${idx}`}
            className="p-4 rounded-2xl bg-[#090615] border border-white/[0.07] flex flex-col justify-between hover:border-purple-500/50 hover:bg-[#120a2b] transition-all shadow-[0_10px_25px_rgba(0,0,0,0.5)] group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h5 className="font-extrabold text-xs text-white truncate group-hover:text-purple-300 transition-colors">
                  {hotel.name}
                </h5>
                {hotel.rating && (
                  <span className="text-[11px] font-black text-amber-300 flex items-center gap-0.5 flex-shrink-0">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {hotel.rating}
                  </span>
                )}
              </div>

              {hotel.localityBadge && (
                <div className="mb-2">
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {hotel.localityBadge}
                  </span>
                </div>
              )}

              <p className="text-[11px] text-slate-400 line-clamp-2 mb-4 leading-relaxed font-medium">
                {hotel.address || `Central ${destinationName}`}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[11px]">
              <span className="text-purple-300 font-bold">{hotel.priceLevel || 'Boutique Stay'}</span>

              <a
                href={
                  hotel.mapsUrl ||
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    hotel.name + ' hotel ' + destinationName
                  )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1"
              >
                <span>View Map</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
