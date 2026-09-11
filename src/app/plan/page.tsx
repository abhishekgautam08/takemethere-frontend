'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, LocationSuggestion } from '@/lib/api';
import { useSSE } from '@/hooks/useSSE';
import { useAuth } from '@/context/AuthContext';
import { DurationSelector } from '@/components/planning/DurationSelector';
import { InterestSelector } from '@/components/planning/InterestSelector';
import { TransportSelector } from '@/components/planning/TransportSelector';
import { PaceSelector } from '@/components/planning/PaceSelector';
import { AgentExecutionStepper } from '@/components/chat/AgentExecutionStepper';
import Link from 'next/link';
import { PaymentModal } from '@/components/payment/PaymentModal';
import {
  Sparkles,
  MapPin,
  ArrowRight,
  Bot,
  MessageSquarePlus,
  AlertCircle,
  LocateFixed,
  Loader2,
  CheckCircle2,
  Navigation,
  Compass,
  User,
  Zap,
  Lock,
} from 'lucide-react';

function PlanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDest = searchParams.get('dest') || '';
  const { isAuthenticated, user, usage, refreshUsage } = useAuth();

  const [destination, setDestination] = useState(initialDest);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
    area?: string;
    city?: string;
  } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationSuccessMsg, setLocationSuccessMsg] = useState<string | null>(null);


  // Autocomplete dropdown state
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [isSearchingSuggestions, setIsSearchingSuggestions] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const autocompleteRef = useRef<HTMLDivElement>(null);

  const [duration, setDuration] = useState(0);
  const [interests, setInterests] = useState<string[]>([]);
  const [transport, setTransport] = useState('');
  const [pace, setPace] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');

  const [createdTripId, setCreatedTripId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (autocompleteRef.current && !autocompleteRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch suggestions with debounce
  useEffect(() => {
    if (!destination.trim() || destination.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearchingSuggestions(true);
      try {
        const results = await api.autocompleteLocations(destination);
        setSuggestions(results);
      } catch (err) {
        // silent fallback
      } finally {
        setIsSearchingSuggestions(false);
      }
    }, 280);

    return () => clearTimeout(timer);
  }, [destination]);

  // GPS Location Handler
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setValidationError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setLocationSuccessMsg(null);
    setValidationError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await api.reverseGeocode(latitude, longitude);
          const formatted = res.formattedName || `${res.locality || res.city}, ${res.city}`;
          setDestination(formatted);
          setUserLocation({
            latitude,
            longitude,
            area: res.locality || res.suburb,
            city: res.city,
          });
          setLocationSuccessMsg(`📍 Location detected: ${formatted}`);
          setShowSuggestions(false);
        } catch (err: any) {
          setValidationError('Could not reverse-geocode your GPS location. Please type your city or area manually.');
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);
        if (error.code === error.PERMISSION_DENIED) {
          setValidationError('Location access denied. Please type your destination city or area manually.');
        } else {
          setValidationError('Could not retrieve GPS coordinates. Please type your area or city.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleSelectSuggestion = (item: LocationSuggestion) => {
    setDestination(item.name);
    if (item.latitude && item.longitude) {
      setUserLocation({
        latitude: item.latitude,
        longitude: item.longitude,
        area: item.area,
        city: item.city,
      });
    }
    setShowSuggestions(false);
    setLocationSuccessMsg(`Selected: ${item.name}`);
    if (validationError) setValidationError(null);
  };

  // Form Validation
  const isValid =
    destination.trim().length > 0 &&
    duration > 0 &&
    interests.length > 0 &&
    transport !== '' &&
    pace !== '';

  // SSE Stream
  const { events, currentStep, isDone, error } = useSSE(createdTripId, (event) => {
    setTimeout(() => {
      if (createdTripId) {
        router.push(`/trip/${createdTripId}`);
      }
    }, 1200);
  });

  const isPaywallActive =
    isAuthenticated &&
    user?.role !== 'admin' &&
    usage !== null &&
    usage.freeRemaining <= 0 &&
    usage.paidCredits <= 0;

  const triggerTripCreation = async () => {
    setValidationError(null);
    setIsSubmitting(true);
    try {
      const trip = await api.createTrip({
        destination: destination.trim(),
        duration,
        preferences: {
          interests,
          transport,
          pace,
          customPrompt: customPrompt.trim() || undefined,
          userLocation: userLocation || undefined,
        },
      });
      await refreshUsage();
      setCreatedTripId(trip.id);
    } catch (err: any) {
      if (
        err.message?.includes('PAYMENT_REQUIRED') ||
        err.message?.includes('402') ||
        err.message?.includes('free itineraries')
      ) {
        setShowPaymentModal(true);
      } else {
        setValidationError(err.message || 'Failed to start planning');
      }
      setIsSubmitting(false);
    }
  };

  const handlePaymentSuccess = async () => {
    setShowPaymentModal(false);
    await refreshUsage();
    await triggerTripCreation();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || isSubmitting) {
      if (!destination.trim()) setValidationError('Please enter a destination city or area.');
      else if (duration <= 0) setValidationError('Please select trip duration (e.g. 2 Days, 3 Days).');
      else if (interests.length === 0) setValidationError('Please select at least 1 interest.');
      else if (!transport) setValidationError('Please select a preferred transport mode.');
      else if (!pace) setValidationError('Please select travelling places per day.');
      return;
    }

    if (!isAuthenticated) {
      setValidationError('Please sign in or create an account to use your 2 free itineraries.');
      router.push('/login');
      return;
    }

    if (isPaywallActive) {
      setShowPaymentModal(true);
      return;
    }

    await triggerTripCreation();
  };


  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      {/* If planning is in progress with live SSE */}
      {createdTripId ? (
        <div className="space-y-6 animate-fade-in">
          <AgentExecutionStepper
            destination={destination}
            events={events}
            currentStep={currentStep}
            isDone={isDone}
            error={error}
          />
        </div>
      ) : (
        /* Planning Form */
        <div className="p-6 sm:p-10 rounded-3xl bg-[#080d1a] border border-white/[0.1] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(6,182,212,0.1)] space-y-9 animate-fade-in backdrop-blur-2xl">
          {/* Header */}
          <div className="border-b border-white/[0.08] pb-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-black uppercase tracking-wider mb-3.5 shadow-sm">
              <Bot className="w-4 h-4" />
              <span>AI Hyper-Local Travel Concierge</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Design Your Personalized Itinerary
            </h1>
            <p className="text-sm text-slate-300/80 mt-2 font-medium">
              Detect your exact location or enter any area/city to get verified hotels, bike/car rentals, public transit, and a tailored sightseeing plan.
            </p>

            {/* Account & Quota Status Banner */}
            {!isAuthenticated ? (
              <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-transparent border border-cyan-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-fade-in">
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <User className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>
                    New to TakeMeThere? <strong className="text-white">Get 2 Free AI Itineraries</strong> on signup, then ₹50 per itinerary.
                  </span>
                </div>
                <Link
                  href="/login"
                  className="font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:scale-105 px-3.5 py-1.5 rounded-xl transition-all whitespace-nowrap self-start sm:self-auto text-xs shadow-sm shadow-cyan-500/20"
                >
                  Sign In to Claim Free →
                </Link>
              </div>
            ) : user?.role === 'admin' ? (
              <div className="mt-4 p-3 rounded-2xl bg-purple-500/10 border border-purple-500/25 inline-flex items-center gap-2.5 text-xs text-purple-200 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                <span>
                  🛡️ Administrator Account (<strong className="text-white">{user?.name}</strong>) • <strong>Unlimited AI Itineraries Active</strong>
                </span>
              </div>
            ) : (
              <div className="mt-4 p-3 rounded-2xl bg-[#060a14] border border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5 text-xs animate-fade-in">
                <div className="flex items-center gap-2.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Signed in as <strong className="text-white">{user?.name}</strong></span>
                </div>

                {/* Quota Badge */}
                <div className="flex items-center gap-2">
                  {usage && usage.freeRemaining > 0 ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold text-[11px]">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      <span>{usage.freeRemaining} of 2 Free Itineraries Remaining</span>
                    </span>
                  ) : usage && usage.paidCredits > 0 ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-bold text-[11px]">
                      <Zap className="w-3 h-3 text-cyan-400" />
                      <span>{usage.paidCredits} Paid Credit(s) Ready</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPaymentModal(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold text-[11px] hover:bg-amber-500/25 hover:scale-105 transition-all cursor-pointer shadow-sm shadow-amber-500/10"
                    >
                      <Lock className="w-3 h-3 text-amber-400" />
                      <span>Free Quota Used (2/2) • Unlock for ₹50</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-9">
            {/* Destination & Location Input */}
            <div className="space-y-3" ref={autocompleteRef}>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
                  Starting Location / Destination Area <span className="text-cyan-400">*</span>
                </label>
                {!destination.trim() && (
                  <span className="text-xs text-amber-400/90 font-semibold">Required</span>
                )}
              </div>

              <div className="relative">
                <div className="absolute left-4 top-4 flex items-center pointer-events-none">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                </div>

                <input
                  type="text"
                  value={destination}
                  onFocus={() => {
                    if (suggestions.length > 0) setShowSuggestions(true);
                  }}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    setShowSuggestions(true);
                    setLocationSuccessMsg(null);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Type area, city, or destination..."
                  required
                  className="w-full bg-[#050811] text-white pl-12 pr-44 py-4 rounded-2xl border border-white/[0.1] focus:outline-none focus:border-cyan-400 text-sm md:text-base font-semibold placeholder:text-slate-500 shadow-inner transition-all"
                />

                {/* GPS Detect Location Button */}
                <div className="absolute right-2.5 top-2.5">
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={isLocating}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all shadow-md ${
                      isLocating
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 cursor-wait'
                        : 'bg-[#0f172a] hover:bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 hover:text-white hover:scale-105 active:scale-95'
                    }`}
                  >
                    {isLocating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                        <span>Locating...</span>
                      </>
                    ) : (
                      <>
                        <LocateFixed className="w-4 h-4 text-cyan-400" />
                        <span>Use GPS</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Autocomplete Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-[#090f1e]/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 overflow-hidden divide-y divide-white/[0.06] animate-fade-in max-h-72 overflow-y-auto">
                    <div className="px-4 py-2.5 bg-black/50 text-[11px] font-black uppercase tracking-wider text-cyan-400 flex items-center justify-between">
                      <span>Matching Localities & Cities</span>
                      <Compass className="w-4 h-4" />
                    </div>
                    {suggestions.map((item, idx) => (
                      <button
                        key={`${item.name}-${idx}`}
                        type="button"
                        onClick={() => handleSelectSuggestion(item)}
                        className="w-full px-4 py-3 text-left hover:bg-cyan-500/15 flex items-start gap-3.5 transition-colors group"
                      >
                        <Navigation className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300">
                            {item.name}
                          </div>
                          {item.subTitle && (
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              {item.subTitle}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Location Detected Badge */}
              {locationSuccessMsg && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold animate-fade-in shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{locationSuccessMsg}</span>
                </div>
              )}
            </div>

            {/* Duration Selector */}
            <DurationSelector
              value={duration}
              onChange={(d) => {
                setDuration(d);
                if (validationError) setValidationError(null);
              }}
            />

            {/* Interest Selector */}
            <InterestSelector
              selected={interests}
              onChange={(i) => {
                setInterests(i);
                if (validationError) setValidationError(null);
              }}
            />

            {/* Transport Selector */}
            <TransportSelector
              value={transport}
              onChange={(t) => {
                setTransport(t);
                if (validationError) setValidationError(null);
              }}
            />

            {/* Pace / Places per day Selector */}
            <PaceSelector
              value={pace}
              onChange={(p) => {
                setPace(p);
                if (validationError) setValidationError(null);
              }}
            />

            {/* Optional Custom Instructions / Special Desires */}
            <div className="space-y-3.5 p-5 sm:p-6 rounded-2xl bg-[#060913] border border-white/[0.08] shadow-inner">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <MessageSquarePlus className="w-4 h-4 text-cyan-400" />
                  <label className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Custom Instructions & Special Requests{' '}
                    <span className="text-slate-500 font-normal capitalize">(Optional)</span>
                  </label>
                </div>
                <span className="text-[11px] text-cyan-400 font-bold hidden sm:inline">
                  ⚡ ≥50% Daily Stops Guaranteed to Match
                </span>
              </div>

              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Explain your specific desires: e.g. 'see the river and riverside spots', 'photography sunset viewpoints', 'mountain ridges and peaceful treks', 'famous street sweets & cafes'..."
                rows={3}
                className="w-full bg-[#090e1a] text-white p-4 rounded-xl border border-white/[0.08] focus:outline-none focus:border-cyan-400 text-xs sm:text-sm font-medium placeholder:text-slate-500 resize-none transition-all shadow-inner"
              />

              {/* Quick Suggestion Pills */}
              <div className="space-y-2">
                <span className="text-[11px] text-slate-400 font-semibold block">
                  Quick ideas (click to auto-fill):
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    '🌊 See rivers & water streams',
                    '📸 Photography & scenic viewpoints',
                    '🏔️ Mountain peaks & ridge trails',
                    '☕ Famous local street food & cafes',
                    '🌿 Quiet nature walks & hidden gems',
                    '🛕 Ancient temples & spiritual ghats',
                  ].map((idea) => {
                    const cleanText = idea.replace(/^[^\s]+\s/, '');
                    const isSelected = customPrompt
                      .toLowerCase()
                      .includes(cleanText.toLowerCase().slice(0, 8));
                    return (
                      <button
                        key={idea}
                        type="button"
                        onClick={() => setCustomPrompt(idea.replace(/^[^\s]+\s/, ''))}
                        className={`text-[11px] px-3 py-1.5 rounded-xl border transition-all font-semibold ${
                          isSelected
                            ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                            : 'bg-black/40 text-slate-400 hover:text-white border-white/[0.07] hover:border-white/20'
                        }`}
                      >
                        {idea}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Validation Error Banner */}
            {validationError && (
              <div className="p-4 rounded-xl bg-red-950/50 border border-red-500/50 flex items-center gap-3 text-xs font-bold text-red-200 animate-fade-in shadow-md">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

              {/* Submit Button */}
              <div className="pt-2 border-t border-white/[0.08]">
                <button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  className={`w-full py-4 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-3 shadow-xl transition-all ${
                    isValid && !isSubmitting
                      ? isPaywallActive
                        ? 'bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:from-amber-300 hover:to-orange-300 text-slate-950 shadow-[0_0_30px_rgba(245,158,11,0.35)] hover:shadow-[0_0_45px_rgba(245,158,11,0.55)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer'
                        : 'bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 shadow-[0_0_30px_rgba(6,182,212,0.35)] hover:shadow-[0_0_45px_rgba(6,182,212,0.55)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer'
                      : 'bg-slate-900 text-slate-600 border border-white/[0.06] cursor-not-allowed opacity-50'
                  }`}
                >
                  {isPaywallActive ? (
                    <Lock className="w-5 h-5 text-slate-950" />
                  ) : (
                    <Sparkles className={`w-5 h-5 ${isValid ? 'fill-slate-950' : 'text-slate-600'}`} />
                  )}
                  <span>
                    {isSubmitting
                      ? 'Starting Autonomous Agent...'
                      : !isValid
                      ? 'Complete Required Options to Generate'
                      : isPaywallActive
                      ? 'Unlock & Generate Itinerary (₹50 INR)'
                      : 'Generate Itinerary with AI Agent'}
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ₹50 Paywall Payment Modal */}
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
          destinationName={destination}
        />
      </div>
    );
  }

export default function PlanPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-slate-400 font-mono">Loading planner...</div>}>
      <PlanContent />
    </Suspense>
  );
}
