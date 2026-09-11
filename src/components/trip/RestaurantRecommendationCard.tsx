'use client';

import { useState } from 'react';
import { Restaurant } from '@/types';
import { Utensils, Star, ExternalLink, RefreshCw } from 'lucide-react';

interface RestaurantRecommendationCardProps {
  restaurants?: Restaurant[];
  destinationName: string;
}

export function RestaurantRecommendationCard({ restaurants, destinationName }: RestaurantRecommendationCardProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);

  if (!restaurants || restaurants.length === 0) return null;

  const pageSize = 4;
  const total = restaurants.length;

  const handleRefresh = () => {
    setIsRotating(true);
    setStartIndex((prev) => (prev + pageSize) % total);
    setTimeout(() => setIsRotating(false), 400);
  };

  const displayedRestaurants = [];
  for (let i = 0; i < Math.min(pageSize, total); i++) {
    displayedRestaurants.push(restaurants[(startIndex + i) % total]);
  }

  return (
    <div className="p-6 rounded-3xl border border-amber-500/30 bg-[#120b04]/90 backdrop-blur-2xl mb-8 shadow-[0_20px_45px_rgba(0,0,0,0.6),0_0_25px_rgba(245,158,11,0.12)]">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-black text-base text-white tracking-tight">
              Recommended Food & Dining in {destinationName}
            </h4>
            <p className="text-xs text-slate-400 font-medium">
              Authentic local eateries, street delicacies, and must-visit food spots
            </p>
          </div>
        </div>

        {total > pageSize && (
          <button
            type="button"
            onClick={handleRefresh}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-900/40 hover:bg-amber-800/60 border border-amber-500/40 text-amber-200 text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
            <span>Refresh Dining</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayedRestaurants.map((rest, idx) => (
          <div
            key={`${rest.id || rest.name}-${idx}`}
            className="p-4 rounded-2xl bg-[#0a0602] border border-white/[0.07] flex flex-col justify-between hover:border-amber-500/50 hover:bg-[#1a0e04] transition-all shadow-[0_10px_25px_rgba(0,0,0,0.5)] group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h5 className="font-extrabold text-xs text-white truncate group-hover:text-amber-300 transition-colors">
                  {rest.name}
                </h5>
                {rest.rating && (
                  <span className="text-[11px] font-black text-amber-400 flex items-center gap-0.5 flex-shrink-0">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {rest.rating}
                  </span>
                )}
              </div>

              {rest.localityBadge && (
                <div className="mb-2">
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {rest.localityBadge}
                  </span>
                </div>
              )}

              <p className="text-[11px] text-amber-300 font-bold truncate mb-1">
                {rest.cuisine || 'Local Specialties'}
              </p>
              {rest.recommendedDish && (
                <p className="text-[10px] text-emerald-400 font-bold line-clamp-1 mb-1.5">
                  ✨ Must try: {rest.recommendedDish}
                </p>
              )}
              <p className="text-[11px] text-slate-400 line-clamp-1 mb-3 leading-relaxed font-medium">
                {rest.address || `Central ${destinationName}`}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[11px]">
              <span className="text-slate-400 font-medium">{rest.priceLevel || 'Authentic Taste'}</span>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  rest.name + ' ' + destinationName
                )}`}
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
