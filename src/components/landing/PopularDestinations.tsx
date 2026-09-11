'use client';

import Link from 'next/link';
import { POPULAR_DESTINATIONS } from '@/lib/constants';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';

export function PopularDestinations() {
  return (
    <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider mb-3 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Handcrafted Destinations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Explore Curated World Sights
          </h2>
        </div>
        <p className="text-sm text-slate-400 max-w-md">
          Discover verified heritage monuments, realistic travel timings, and local culinary hotspots curated by the autonomous agent.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {POPULAR_DESTINATIONS.map((dest) => (
          <div
            key={dest.name}
            className="group rounded-3xl overflow-hidden flex flex-col bg-[#0a1020] border border-white/[0.08] hover:border-cyan-500/50 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.7)] hover:shadow-[0_20px_45px_-10px_rgba(6,182,212,0.25)] transition-all duration-300 hover:-translate-y-2"
          >
            {/* Image Container with Ambient Shadow */}
            <div className="relative h-56 w-full overflow-hidden bg-slate-900">
              <img
                src={dest.coverImage}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020] via-[#0a1020]/30 to-transparent" />
              
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                <span className="font-extrabold text-xl flex items-center gap-1.5 drop-shadow-md">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  {dest.name}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-slate-200">
                  {dest.country}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <p className="text-xs text-slate-300/90 line-clamp-2 mb-4 leading-relaxed font-medium">
                {dest.tagline}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {dest.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-cyan-300 border border-white/[0.07]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Plan Action */}
              <Link
                href={`/plan?dest=${encodeURIComponent(dest.name)}`}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 hover:from-cyan-500 hover:to-emerald-400 text-slate-200 hover:text-slate-950 font-bold text-xs flex items-center justify-center gap-2 border border-white/10 hover:border-transparent transition-all group/btn shadow-md active:scale-95"
              >
                <span>Plan {dest.name} Trip</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
