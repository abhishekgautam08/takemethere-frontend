'use client';

import { PublicTransitInfo } from '@/types';
import { Bus, MapPin, Info, ArrowRight, Train } from 'lucide-react';

interface PublicTransitCardProps {
  transit?: PublicTransitInfo;
}

export function PublicTransitCard({ transit }: PublicTransitCardProps) {
  if (!transit) return null;

  return (
    <div className="glass-panel p-5 rounded-2xl border border-emerald-500/20 bg-surface-card/90 shadow-lg shadow-black/40 mb-6 transition-all hover:border-emerald-500/30">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-sm shadow-emerald-500/10">
          <Bus className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <h4 className="font-bold text-sm text-white tracking-tight">Public Transit & City Bus Routes</h4>
            {transit.areaServed && (
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                📍 Serving {transit.areaServed}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">
            {transit.transitSummary || 'Local buses, metro lines, and feeder routes connecting tourist attractions'}
          </p>
        </div>
      </div>

      {transit.metroLines && transit.metroLines.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3.5">
          {transit.metroLines.map((line, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface-elevated/90 border border-surface-border text-xs text-emerald-300 font-medium shadow-inner"
            >
              <Train className="w-3.5 h-3.5 text-emerald-400" />
              <span>{line}</span>
            </div>
          ))}
        </div>
      )}

      {transit.popularBuses && transit.popularBuses.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          {transit.popularBuses.map((bus, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-surface-elevated/80 border border-surface-border hover:border-emerald-500/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 font-bold text-[10px] uppercase tracking-wider">
                    {bus.routeNumber}
                  </span>
                  {bus.frequency && (
                    <span className="text-[10px] text-slate-400 font-medium">
                      {bus.frequency}
                    </span>
                  )}
                </div>

                <h5 className="font-bold text-xs text-white mb-2 group-hover:text-emerald-300 transition-colors">{bus.name}</h5>

                <div className="text-[11px] text-slate-300 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                    <span className="truncate text-slate-300">{bus.from}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <ArrowRight className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                    <span className="truncate text-slate-300">{bus.to}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {transit.tips && transit.tips.length > 0 && (
        <div className="p-3 rounded-xl bg-surface-elevated/50 border border-surface-border text-xs text-slate-300 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            {transit.tips.map((tip, idx) => (
              <p key={idx} className="text-slate-300">• {tip}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
