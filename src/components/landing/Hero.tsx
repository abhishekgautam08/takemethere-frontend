'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, MapPin, ArrowRight, ShieldCheck, Compass } from 'lucide-react';

export function Hero() {
  const [destination, setDestination] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    router.push(`/plan?dest=${encodeURIComponent(destination.trim())}`);
  };

  const quickPicks = ['Jaipur', 'Goa', 'Kyoto', 'Paris', 'Udaipur', 'Bali'];

  return (
    <section className="relative pt-16 pb-24 md:pt-28 md:pb-36 overflow-hidden">
      {/* Dynamic Background Spotlight Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/15 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-10 w-[350px] h-[250px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
        {/* Futuristic Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0a1020]/90 border border-cyan-500/30 text-xs font-bold text-cyan-300 mb-8 shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="tracking-wide">Real-World Routes • Verified Coordinates • Zero Hallucinations</span>
        </div>

        {/* High-Impact Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-6 leading-[1.05]">
          Plan Your Journey with an{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]">
            AI Travel Agent
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300/90 mb-10 leading-relaxed font-normal">
          Not just a generic chatbot. An autonomous agent that researches real attractions, computes precise transit routes, reserves dining spots, and crafts your day-by-day map itinerary.
        </p>

        {/* Tactile Dark Search Container */}
        <form
          onSubmit={handleSearch}
          className="max-w-2xl mx-auto p-2.5 rounded-3xl bg-[#0a1020]/95 border border-white/[0.12] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.15)] flex flex-col sm:flex-row items-center gap-2.5 backdrop-blur-2xl transition-all focus-within:border-cyan-400/80 focus-within:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8),0_0_40px_rgba(6,182,212,0.25)]"
        >
          <div className="relative flex-1 w-full flex items-center">
            <MapPin className="absolute left-4 w-5 h-5 text-cyan-400 pointer-events-none" />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where do you want to travel? (e.g. Jaipur, Goa, Kyoto)"
              className="w-full bg-[#070b14] text-white pl-12 pr-4 py-4 rounded-2xl border border-white/[0.08] focus:outline-none focus:border-cyan-500 text-sm md:text-base font-semibold placeholder:text-slate-500 shadow-inner"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-black text-sm md:text-base flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.55)] hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <span>Start Planning</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Pick Destination Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
          <span className="font-bold text-slate-400 mr-1 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            Popular Destinations:
          </span>
          {quickPicks.map((pick) => (
            <button
              key={pick}
              type="button"
              onClick={() => router.push(`/plan?dest=${encodeURIComponent(pick)}`)}
              className="px-3.5 py-1.5 rounded-xl bg-[#0e1628] hover:bg-cyan-500/20 text-slate-200 hover:text-cyan-300 border border-white/[0.08] hover:border-cyan-500/50 transition-all font-semibold shadow-sm hover:scale-105 active:scale-95"
            >
              📍 {pick}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
