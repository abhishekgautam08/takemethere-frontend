'use client';

import { useState } from 'react';
import { Activity } from '@/types';
import { X, Sparkles, RefreshCw, Trash2, Bot } from 'lucide-react';

interface ModifyActivityModalProps {
  activity: Activity | null;
  dayNumber: number;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (action: 'replace' | 'remove', prompt?: string) => Promise<void>;
}

export function ModifyActivityModal({
  activity,
  dayNumber,
  isOpen,
  onClose,
  onSubmit,
}: ModifyActivityModalProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen || !activity) return null;

  const handleAction = async (action: 'replace' | 'remove') => {
    setLoading(true);
    try {
      await onSubmit(action, prompt);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'Replace with an outdoor scenic viewpoint',
    'Replace with a local artisan bazaar / shopping street',
    'Replace with a peaceful garden or cafe',
    'Replace with an architectural photography spot',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/85 backdrop-blur-xl animate-fade-in">
      <div className="glass-panel w-full max-w-lg p-6 sm:p-7 rounded-3xl border border-surface-border bg-surface-card/95 shadow-2xl shadow-black/90 relative">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl hover:bg-surface-elevated transition-colors border border-transparent hover:border-surface-border"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/10">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Modify Activity</h3>
            <p className="text-xs text-slate-400">
              Day {dayNumber} • Current: <span className="text-cyan-300 font-semibold">{activity.title}</span>
            </p>
          </div>
        </div>

        {/* Input for custom AI replacement */}
        <div className="space-y-3.5 mb-6">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
            What would you prefer instead?
          </label>
          <div className="relative">
            <Bot className="absolute left-3.5 top-3.5 w-4 h-4 text-cyan-400 pointer-events-none" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Replace this with an outdoor activity or scenic sunset spot"
              className="w-full bg-surface-elevated text-white pl-10 pr-4 py-3 rounded-xl border border-surface-border focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-xs transition-all placeholder:text-slate-500"
            />
          </div>

          {/* Quick Suggestions */}
          <div className="space-y-2 pt-1">
            <span className="text-[11px] text-slate-400 block font-medium">Quick Suggestions:</span>
            <div className="flex flex-col gap-1.5">
              {quickPrompts.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => setPrompt(qp)}
                  className="text-left text-xs px-3.5 py-2.5 rounded-xl bg-surface-elevated/70 hover:bg-surface-elevated text-slate-300 hover:text-cyan-300 border border-surface-border hover:border-cyan-500/30 transition-all group flex items-center gap-2"
                >
                  <span className="text-cyan-400 group-hover:scale-110 transition-transform">✨</span>
                  <span>{qp}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-surface-border">
          <button
            type="button"
            onClick={() => handleAction('remove')}
            disabled={loading}
            className="px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/30 text-xs font-bold flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove Stop</span>
          </button>

          <button
            type="button"
            onClick={() => handleAction('replace')}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            <span>{loading ? 'Recalculating Routes...' : 'Apply AI Replacement'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
