'use client';

import { CheckCircle2, Loader2, Sparkles, Bot, Terminal } from 'lucide-react';
import { AgentEvent } from '@/types';

interface AgentExecutionStepperProps {
  destination: string;
  events: AgentEvent[];
  currentStep: string;
  isDone: boolean;
  error: string | null;
}

export function AgentExecutionStepper({
  destination,
  events,
  currentStep,
  isDone,
  error,
}: AgentExecutionStepperProps) {
  const steps = [
    { key: 'places', label: 'Finding verified attractions & heritage sights', doneTypes: ['places_found', 'calculating_routes', 'finding_restaurants', 'building_itinerary', 'itinerary_ready'] },
    { key: 'routes', label: 'Calculating road transit times & speeds', doneTypes: ['routes_calculated', 'finding_restaurants', 'building_itinerary', 'itinerary_ready'] },
    { key: 'food', label: 'Curating top-rated authentic dining & cafes', doneTypes: ['restaurants_found', 'building_itinerary', 'itinerary_ready'] },
    { key: 'schedule', label: 'Sequencing time slots & opening hours', doneTypes: ['building_itinerary', 'optimizing_itinerary', 'itinerary_ready'] },
    { key: 'optimize', label: 'Optimizing route geography to reduce transit', doneTypes: ['itinerary_ready'] },
  ];

  const receivedTypes = new Set(events.map((e) => e.type));

  return (
    <div className="p-7 sm:p-9 rounded-3xl bg-[#080d1a] border border-cyan-500/50 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_35px_rgba(6,182,212,0.2)] relative overflow-hidden">
      {/* Background Ambient Cyber Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-white/[0.08] mb-7 relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Bot className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-black text-white text-lg flex items-center gap-2.5">
              Autonomous Travel Agent
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm">
                Live Execution
              </span>
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              Generating your {destination} itinerary with real-world geospatial data
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-cyan-300 font-bold px-3.5 py-1.5 rounded-full bg-black/60 border border-cyan-500/30 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>{isDone ? 'Itinerary Ready' : 'Processing Pipeline'}</span>
        </div>
      </div>

      {/* Stepper List */}
      <div className="space-y-4 mb-7 relative z-10">
        {steps.map((step) => {
          const isStepCompleted = step.doneTypes.some((t) => receivedTypes.has(t as any)) || isDone;
          const isStepActive = !isStepCompleted && !isDone;

          return (
            <div 
              key={step.key} 
              className={`flex items-center justify-between p-3 rounded-2xl transition-all ${
                isStepActive ? 'bg-cyan-500/[0.07] border border-cyan-500/30' : 'bg-black/20'
              }`}
            >
              <div className="flex items-center gap-3.5">
                {isStepCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                ) : isStepActive ? (
                  <Loader2 className="w-5 h-5 text-cyan-400 animate-spin flex-shrink-0 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                ) : (
                  <div className="w-5 h-5 rounded-full border border-white/20 flex-shrink-0" />
                )}
                <span
                  className={`text-xs font-bold ${
                    isStepCompleted
                      ? 'text-slate-200'
                      : isStepActive
                      ? 'text-cyan-300'
                      : 'text-slate-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>

              <span
                className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-md ${
                  isStepCompleted
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : isStepActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse'
                    : 'bg-black/40 text-slate-600 border border-white/5'
                }`}
              >
                {isStepCompleted ? 'DONE' : isStepActive ? 'RUNNING' : 'QUEUED'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Live Terminal Output Box */}
      <div className="p-4 rounded-2xl bg-[#04060b] border border-white/10 flex items-center gap-3 relative z-10 shadow-inner">
        <Terminal className="w-4 h-4 text-cyan-400 flex-shrink-0" />
        <p className="text-xs text-slate-300 font-mono truncate">
          {error ? `⚠️ Error: ${error}` : currentStep}
        </p>
      </div>
    </div>
  );
}
