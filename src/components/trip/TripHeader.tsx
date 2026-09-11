'use client';

import { Trip } from '@/types';
import { Sparkles, MapPin, Calendar, Zap, Compass, Loader2 } from 'lucide-react';

interface TripHeaderProps {
  trip: Trip;
  onOptimizeClick: () => void;
  isOptimizing: boolean;
}

export function TripHeader({ trip, onOptimizeClick, isOptimizing }: TripHeaderProps) {
  const getTransportIcon = (mode?: string) => {
    switch (mode) {
      case 'bike':
        return '🏍️ Bike / Scooter';
      case 'car':
        return '🚗 Car / Rental';
      case 'cab':
        return '🚕 Cab / Taxi';
      case 'public':
        return '🚌 City Bus & Metro';
      default:
        return '🚶 Walking';
    }
  };

  return (
    <div className="p-6 md:p-8 rounded-3xl bg-[#080d1a] border border-white/[0.1] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(6,182,212,0.1)] relative overflow-hidden mb-8 backdrop-blur-2xl">
      {/* Background Image / Ambient Gradient */}
      {trip.destination.coverImage && (
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img
            src={trip.destination.coverImage}
            alt={trip.destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a] via-[#080d1a]/80 to-transparent" />
        </div>
      )}

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          {/* Destination Badge */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-black uppercase tracking-wider shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{trip.destination.name}, {trip.destination.country || 'India'}</span>
            </div>
            {trip.destination.isLocalizedArea && (
              <span className="text-[11px] font-black px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                📍 Hyper-Local Itinerary
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-2">
            {trip.destination.name} — {trip.duration} Day AI Journey
          </h1>

          <p className="text-sm text-slate-300/85 max-w-2xl font-medium">
            {trip.destination.tagline || 'Personalized, realistic day-by-day travel plan with verified route times.'}
          </p>

          {/* Metadata Chips */}
          <div className="flex flex-wrap items-center gap-2.5 mt-5">
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-xl bg-slate-900/90 text-slate-200 border border-white/10 flex items-center gap-1.5 shadow-sm">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              {trip.duration} {trip.duration === 1 ? 'Day' : 'Days'}
            </span>

            <span className="text-xs font-bold px-3.5 py-1.5 rounded-xl bg-slate-900/90 text-slate-200 border border-white/10 flex items-center gap-1.5 shadow-sm">
              <span>{getTransportIcon(trip.preferences.transport)}</span>
            </span>

            <span className="text-xs font-bold px-3.5 py-1.5 rounded-xl bg-slate-900/90 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 shadow-sm capitalize">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              {trip.preferences.pace || 'Balanced'} Pace
            </span>

            {trip.preferences.interests.map((interest) => (
              <span
                key={interest}
                className="text-xs font-bold px-3.5 py-1.5 rounded-xl bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 shadow-sm"
              >
                ✨ {interest}
              </span>
            ))}
          </div>

          {/* Special Request / Custom Instructions Banner */}
          {trip.preferences.customPrompt && (
            <div className="mt-4 p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 flex items-center gap-3.5 shadow-[0_0_25px_rgba(6,182,212,0.15)]">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center flex-shrink-0 border border-cyan-500/30 shadow-sm">
                <Compass className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-cyan-400">
                    🎯 Special Request Active (Enforced ≥50% Daily Stops)
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-100 italic mt-0.5">
                  "{trip.preferences.customPrompt}"
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Action Button: Optimize My Trip */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOptimizeClick}
            disabled={isOptimizing}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm flex items-center gap-2.5 shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:shadow-[0_0_35px_rgba(245,158,11,0.55)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 whitespace-nowrap"
          >
            {isOptimizing ? (
              <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
            ) : (
              <Sparkles className="w-4 h-4 fill-slate-950" />
            )}
            <span>{isOptimizing ? 'Optimizing Routes...' : '✨ Optimize My Trip'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
