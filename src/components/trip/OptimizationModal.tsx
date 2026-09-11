'use client';

import { OptimizationMetrics } from '@/types';
import { X, Sparkles, CheckCircle, ArrowRight, Route, Clock, Zap } from 'lucide-react';
import { formatDistance, formatDuration } from '@/lib/utils';

interface OptimizationModalProps {
  metrics: OptimizationMetrics | null;
  isOpen: boolean;
  onClose: () => void;
}

export function OptimizationModal({ metrics, isOpen, onClose }: OptimizationModalProps) {
  if (!isOpen || !metrics) return null;

  const beforeDist = formatDistance(metrics.beforeDistanceMeters);
  const afterDist = formatDistance(metrics.afterDistanceMeters);
  const distSaved = formatDistance(metrics.distanceSavedMeters);

  const beforeTime = formatDuration(metrics.beforeDurationSeconds);
  const afterTime = formatDuration(metrics.afterDurationSeconds);
  const timeSaved = formatDuration(metrics.timeSavedSeconds);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/85 backdrop-blur-xl animate-fade-in">
      <div className="glass-panel w-full max-w-md p-6 sm:p-7 rounded-3xl border border-amber-500/30 bg-surface-card/95 shadow-2xl shadow-amber-500/10 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl hover:bg-surface-elevated transition-colors border border-transparent hover:border-surface-border"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/10">
            <Sparkles className="w-5 h-5 fill-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Route Optimized!</h3>
            <p className="text-xs text-slate-400">Eliminated zigzagging & transit delays</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 mb-5">
          <p className="text-xs text-amber-200 font-medium leading-relaxed">
            {metrics.summary}
          </p>
        </div>

        {/* Before vs After Metric Cards */}
        <div className="space-y-3 mb-6">
          {/* Distance */}
          <div className="p-4 rounded-xl bg-surface-elevated/80 border border-surface-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Route className="w-4 h-4 text-cyan-400" />
              <span className="text-xs text-slate-300 font-medium">Transit Distance</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-500 line-through">{beforeDist}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">{afterDist}</span>
            </div>
          </div>

          {/* Time */}
          <div className="p-4 rounded-xl bg-surface-elevated/80 border border-surface-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className="text-xs text-slate-300 font-medium">Estimated Transit Time</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-500 line-through">{beforeTime}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">{afterTime}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-4 h-4" />
          <span>Apply & View Updated Map</span>
        </button>
      </div>
    </div>
  );
}
