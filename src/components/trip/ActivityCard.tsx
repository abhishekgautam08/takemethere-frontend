'use client';

import { Activity } from '@/types';
import { Star, MapPin, Clock, ExternalLink, RefreshCw, Bike, Hourglass, Sparkles, Camera } from 'lucide-react';

interface ActivityCardProps {
  activity: Activity;
  index: number;
  isActive: boolean;
  onSelect: () => void;
  onChangeClick: () => void;
  onOpenGallery?: () => void;
}

export function ActivityCard({
  activity,
  index,
  isActive,
  onSelect,
  onChangeClick,
  onOpenGallery,
}: ActivityCardProps) {
  const travel = activity.travelFromPrevious;
  const photoCount = activity.photos?.length || (activity.photoUrl ? 1 : 0);

  return (
    <div className="relative">
      {/* Travel from Previous Stop Connector */}
      {travel && (
        <div className="flex items-center gap-3 my-3 ml-7 pl-4 border-l-2 border-dashed border-cyan-500/40 text-xs text-slate-400">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#050811] border border-cyan-500/30 text-[11px] font-mono text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
            <Bike className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold">{travel.distanceFormatted || 'Transit'}</span>
            <span className="text-slate-600">•</span>
            <span>~{travel.durationFormatted || '15 mins'}</span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium hidden sm:inline truncate max-w-sm">
            {travel.instructions}
          </span>
        </div>
      )}

      {/* Main Activity Card */}
      <div
        onClick={onSelect}
        className={`p-5 sm:p-6 rounded-3xl transition-all duration-300 cursor-pointer border ${
          isActive
            ? 'bg-[#0a1428] border-cyan-400 shadow-[0_20px_45px_-10px_rgba(6,182,212,0.25)] ring-1 ring-cyan-400/50 scale-[1.01]'
            : 'bg-[#080d1a] border-white/[0.08] hover:border-white/20 hover:bg-[#0c1426] shadow-[0_12px_30px_rgba(0,0,0,0.6)]'
        }`}
      >
        <div className="flex items-start gap-4">
          {/* Step Number Badge */}
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm flex-shrink-0 shadow-md ${
              isActive
                ? 'bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.5)] scale-105'
                : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
            }`}
          >
            {index + 1}
          </div>

          <div className="flex-1 min-w-0">
            {/* Timing & Meta Badges */}
            <div className="flex items-center gap-2 mb-2.5 flex-wrap">
              {activity.isCustomMatch && (
                <span className="text-xs font-black text-cyan-200 bg-cyan-950/80 px-3 py-1 rounded-xl border border-cyan-400/60 flex items-center gap-1.5 shadow-[0_0_12px_rgba(6,182,212,0.2)]">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                  <span>{activity.customTag || '🎯 Special Request Match'}</span>
                </span>
              )}

              <span className="text-xs font-bold text-emerald-300 bg-emerald-950/50 px-3 py-1 rounded-xl border border-emerald-500/40 flex items-center gap-1.5 shadow-sm">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Open: {activity.openingHours || '09:00 AM - 06:00 PM'}</span>
              </span>

              <span className="text-xs font-bold text-cyan-300 bg-cyan-950/50 px-3 py-1 rounded-xl border border-cyan-500/40 flex items-center gap-1.5 shadow-sm">
                <Hourglass className="w-3.5 h-3.5 text-cyan-400" />
                <span>Suggested: ~{Math.round(activity.estimatedDurationMinutes / 60 * 10) / 10 || 1.5} hrs</span>
              </span>

              {activity.rating && (
                <span className="text-xs font-black text-amber-300 flex items-center gap-1 bg-amber-500/15 px-2.5 py-1 rounded-xl border border-amber-500/30">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {activity.rating}
                </span>
              )}
            </div>

            <h3 className="text-xl font-black text-white mb-1.5 tracking-tight">
              {activity.title}
            </h3>

            {activity.address && (
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mb-3 truncate font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                <span>{activity.address}</span>
              </p>
            )}

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 font-normal">
              {activity.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/[0.08]">
              {/* View Photos Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenGallery) onOpenGallery();
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center gap-1.5 border border-cyan-500/40 shadow-sm transition-all hover:scale-105 active:scale-95"
              >
                <Camera className="w-3.5 h-3.5 text-cyan-400" />
                <span>View Photos ({photoCount})</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeClick();
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 text-xs font-bold flex items-center gap-1.5 border border-white/10 transition-colors active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Change Activity</span>
              </button>

              {activity.mapsUrl && (
                <a
                  href={activity.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-4 py-2 rounded-xl bg-black/40 hover:bg-slate-900 text-slate-400 hover:text-white text-xs font-bold flex items-center gap-1.5 border border-white/10 transition-colors"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
