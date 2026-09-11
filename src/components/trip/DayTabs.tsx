'use client';

import { DayPlan } from '@/types';
import { Route } from 'lucide-react';

interface DayTabsProps {
  days: DayPlan[];
  activeDay: number;
  onSelectDay: (day: number) => void;
}

export function DayTabs({ days, activeDay, onSelectDay }: DayTabsProps) {
  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-3 mb-6 scrollbar-none">
      {days.map((day) => {
        const isActive = activeDay === day.day;
        const totalDistKm = day.totalDistanceMeters ? (day.totalDistanceMeters / 1000).toFixed(1) : null;

        return (
          <button
            key={day.day}
            type="button"
            onClick={() => onSelectDay(day.day)}
            className={`px-5 py-3.5 rounded-2xl border text-left flex-shrink-0 transition-all duration-200 ${
              isActive
                ? 'bg-[#0a1428] text-white border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.25)] scale-[1.02]'
                : 'bg-[#080d1a]/80 hover:bg-[#0d162a] text-slate-400 border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className={`font-black text-sm ${isActive ? 'text-cyan-300' : 'text-slate-200'}`}>
                Day {day.day}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/40 text-slate-400 border border-white/5 font-mono">
                {day.activities.length} stops
              </span>
            </div>
            <p className="text-xs text-slate-300 font-semibold truncate max-w-[170px]">
              {day.title}
            </p>
            {totalDistKm && (
              <div className="flex items-center gap-1.5 mt-1.5 text-[10px] text-cyan-400/90 font-mono font-bold">
                <Route className="w-3.5 h-3.5 text-cyan-400" />
                <span>{totalDistKm} km total</span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
