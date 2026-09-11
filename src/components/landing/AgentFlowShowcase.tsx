'use client';

import { Bot, Search, Route, ShieldCheck, MapPin, Zap } from 'lucide-react';

export function AgentFlowShowcase() {
  const steps = [
    {
      step: '01',
      icon: Search,
      title: 'Live Sights Discovery',
      desc: 'Queries verified Google Places with real GPS coordinates, ratings, and opening hours.',
      badge: 'searchPlaces',
      accentColor: 'text-cyan-400',
      borderColor: 'group-hover:border-cyan-500/50',
      glowColor: 'group-hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]',
      bgGlow: 'bg-cyan-500/10',
    },
    {
      step: '02',
      icon: Route,
      title: 'Transit Modeling',
      desc: 'Calculates real-world speed, distance, and transit minutes for bike, car, and public modes.',
      badge: 'calculateRoute',
      accentColor: 'text-emerald-400',
      borderColor: 'group-hover:border-emerald-500/50',
      glowColor: 'group-hover:shadow-[0_0_25px_rgba(16,185,129,0.25)]',
      bgGlow: 'bg-emerald-500/10',
    },
    {
      step: '03',
      icon: MapPin,
      title: 'Contextual Dining',
      desc: 'Discovers verified regional dining spots & cafes conveniently near scheduled activities.',
      badge: 'searchRestaurants',
      accentColor: 'text-amber-400',
      borderColor: 'group-hover:border-amber-500/50',
      glowColor: 'group-hover:shadow-[0_0_25px_rgba(245,158,11,0.25)]',
      bgGlow: 'bg-amber-500/10',
    },
    {
      step: '04',
      icon: Zap,
      title: 'Route Optimization',
      desc: 'Eliminates geographic zigzagging using TSP heuristics to save travel time.',
      badge: 'optimizeRoute',
      accentColor: 'text-purple-400',
      borderColor: 'group-hover:border-purple-500/50',
      glowColor: 'group-hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]',
      bgGlow: 'bg-purple-500/10',
    },
    {
      step: '05',
      icon: ShieldCheck,
      title: 'Schema Validation',
      desc: 'Strictly validates coordinates, timings, and structures via Zod to prevent halluncinations.',
      badge: 'Zod Verified',
      accentColor: 'text-teal-400',
      borderColor: 'group-hover:border-teal-500/50',
      glowColor: 'group-hover:shadow-[0_0_25px_rgba(20,184,166,0.25)]',
      bgGlow: 'bg-teal-500/10',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#070b14]/70 border-y border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Bot className="w-3.5 h-3.5" />
            <span>Autonomous Agentic Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            How the Travel Concierge Works
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Unlike simple LLM text prompts that imagine roads and closed venues, TakeMeThere executes an autonomous multi-tool chain verifying coordinates, road network speeds, and opening schedules.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group p-6 rounded-3xl bg-[#090f1e] border border-white/[0.08] ${item.borderColor} ${item.glowColor} transition-all duration-300 flex flex-col justify-between relative hover:-translate-y-1.5 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.6)]`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-2xl ${item.bgGlow} border border-white/10 flex items-center justify-center ${item.accentColor} group-hover:scale-110 transition-transform shadow-inner`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black font-mono text-slate-500">
                      {item.step}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-black/50 text-slate-300 border border-white/10 inline-block mb-2.5">
                    {item.badge}
                  </span>

                  <h3 className="text-sm font-bold text-white mb-2 tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
