'use client';

import { TRANSPORT_OPTIONS } from '@/lib/constants';

interface TransportSelectorProps {
  value: string;
  onChange: (transport: string) => void;
}

export function TransportSelector({ value, onChange }: TransportSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
          Preferred Transport Mode <span className="text-cyan-400">*</span>
        </label>
        {!value && (
          <span className="text-xs text-amber-400/90 font-semibold">Please select transport</span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {TRANSPORT_OPTIONS.map((item) => {
          const isSelected = value === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                isSelected
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)] scale-[1.02]'
                  : 'bg-[#090f1e] hover:bg-[#121c33] text-slate-300 hover:text-white border-white/[0.08] hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-2xl p-1.5 rounded-xl bg-black/40 border border-white/5">{item.icon}</span>
                  <span className="font-extrabold text-sm">{item.label}</span>
                </div>
                <p className="text-xs text-slate-400 leading-snug font-medium">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
