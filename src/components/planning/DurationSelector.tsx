'use client';

import { Calendar } from 'lucide-react';

interface DurationSelectorProps {
  value: number;
  onChange: (val: number) => void;
}

export function DurationSelector({ value, onChange }: DurationSelectorProps) {
  const presets = [1, 2, 3, 4, 5, 7, 10, 14, 21, 30];

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
          Trip Duration <span className="text-cyan-400">*</span>
        </label>
        {value > 0 ? (
          <span className="text-xs font-extrabold text-cyan-300 px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25">
            {value} {value === 1 ? 'Day' : 'Days'} Selected
          </span>
        ) : (
          <span className="text-xs text-amber-400/90 font-semibold">Please select or type days</span>
        )}
      </div>

      {/* Preset Chips */}
      <div className="flex flex-wrap gap-2">
        {presets.map((days) => {
          const isSelected = value === days;
          return (
            <button
              key={days}
              type="button"
              onClick={() => onChange(days)}
              className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all duration-200 border ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 text-slate-950 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.35)] scale-105'
                  : 'bg-[#090f1e] hover:bg-[#121c33] text-slate-300 hover:text-white border-white/[0.08] hover:border-white/20'
              }`}
            >
              {days} {days === 1 ? 'Day' : 'Days'}
            </button>
          );
        })}
      </div>

      {/* Custom Duration Input */}
      <div className="flex items-center gap-3 pt-1">
        <div className="relative flex-1">
          <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-cyan-400 pointer-events-none" />
          <input
            type="number"
            min="1"
            max="60"
            value={value > 0 ? value : ''}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val) && val > 0) {
                onChange(Math.min(60, val));
              } else {
                onChange(0);
              }
            }}
            placeholder="Type custom days (e.g. 15, 25, 45)"
            className="w-full bg-[#070b14] text-white pl-10 pr-4 py-3 rounded-xl border border-white/[0.08] focus:outline-none focus:border-cyan-500 text-xs sm:text-sm font-semibold shadow-inner placeholder:text-slate-500"
          />
        </div>
        <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">Custom (1 to 60 days)</span>
      </div>
    </div>
  );
}
