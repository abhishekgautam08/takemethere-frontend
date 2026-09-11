'use client';

import { INTEREST_OPTIONS } from '@/lib/constants';

interface InterestSelectorProps {
  selected: string[];
  onChange: (interests: string[]) => void;
}

export function InterestSelector({ selected, onChange }: InterestSelectorProps) {
  const toggleInterest = (id: string) => {
    if (selected.includes(id)) {
      if (selected.length > 1) {
        onChange(selected.filter((item) => item !== id));
      }
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
          What do you enjoy? <span className="text-cyan-400">*</span>
        </label>
        <span className="text-xs text-slate-400 font-medium">Select 1 or more</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {INTEREST_OPTIONS.map((item) => {
          const isSelected = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleInterest(item.id)}
              className={`p-3.5 rounded-2xl flex items-center gap-3 text-xs font-bold border transition-all text-left ${
                isSelected
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)] scale-[1.02]'
                  : 'bg-[#090f1e] hover:bg-[#121c33] text-slate-300 hover:text-white border-white/[0.08] hover:border-white/20'
              }`}
            >
              <span className="text-lg p-1 rounded-xl bg-black/40 border border-white/5 flex-shrink-0">{item.icon}</span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
