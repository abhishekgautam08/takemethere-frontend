'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Trip } from '@/types';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { PaymentModal } from '@/components/payment/PaymentModal';
import {
  MapPin,
  Calendar,
  Trash2,
  ArrowRight,
  Sparkles,
  Loader2,
  ShieldCheck,
  User as UserIcon,
  LogIn,
  UserPlus,
  Zap,
  CreditCard,
  Plus,
} from 'lucide-react';

export default function TripsPage() {
  const { user, isAuthenticated, isAdmin, usage, refreshUsage, loading: authLoading } = useAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);


  const fetchTrips = async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const data = await api.listTrips();
      setTrips(data);
    } catch (err) {
      console.error('Failed to load trips', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      fetchTrips();
    }
  }, [authLoading, isAuthenticated]);

  const handleDelete = async (e: React.MouseEvent, tripId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this trip?')) return;

    try {
      await api.deleteTrip(tripId);
      setTrips((prev) => prev.filter((t) => t.id !== tripId));
    } catch (err) {
      alert('Failed to delete trip');
    }
  };

  if (authLoading || (isAuthenticated && loading)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-9 h-9 text-cyan-400 animate-spin" />
        <p className="text-xs font-mono text-slate-400">Loading your saved journeys...</p>
      </div>
    );
  }

  // Unauthenticated Banner
  if (!isAuthenticated) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 sm:p-10 glass-panel rounded-3xl border border-white/[0.09] bg-[#0a0f1d]/90 text-center space-y-6 shadow-2xl animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 mx-auto text-2xl shadow-inner">
          <MapPin className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Sign In to Access Your Saved Itineraries
          </h2>
          <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
            Your travel itineraries are securely saved to your personal account. Sign in to view and customize your trips.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/login"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In</span>
          </Link>
          <Link
            href="/register"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0e1628] hover:bg-[#14203a] border border-white/[0.08] text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Free Account</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-12 pb-7 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              {isAdmin ? 'Platform Itineraries' : 'My Saved Trips'}
            </h1>
            {isAdmin && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                ADMIN ACCESS
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 font-medium">
            {isAdmin
              ? 'Administrator view: Overseeing all platform itineraries.'
              : 'Access and customize all your personal AI-generated travel plans.'}
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          {isAdmin && (
            <Link
              href="/admin"
              className="px-5 py-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center gap-2 transition-all shadow-sm"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Open Admin Console</span>
            </Link>
          )}

          <Link
            href="/plan"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2.5 shadow-[0_0_25px_rgba(6,182,212,0.3)] hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] hover:scale-105 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Plan New Trip</span>
          </Link>
        </div>
      </div>

      {/* User Itinerary Quota Bar (non-admin) */}
      {!isAdmin && usage && (
        <div className="mb-10 p-5 sm:p-6 rounded-3xl bg-[#080d1a] border border-white/[0.08] shadow-[0_15px_40px_rgba(0,0,0,0.5)] flex flex-col md:flex-row md:items-center justify-between gap-5 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 flex-shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-black text-white">Your Itinerary Quota</h3>
                {usage.freeRemaining > 0 ? (
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                    2 FREE TIER
                  </span>
                ) : (
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                    ₹50 / ITINERARY
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                {usage.freeRemaining > 0 ? (
                  <>
                    You have <strong className="text-emerald-400">{usage.freeRemaining} free itinerary</strong> remaining out of your 2 free complimentary passes.
                  </>
                ) : (
                  <>
                    Free quota exhausted (2/2 used). Paid credits available: <strong className="text-cyan-400">{usage.paidCredits}</strong>.
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPaymentModal(true)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:scale-105 active:scale-95 text-slate-950 font-black text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Buy Itinerary Credits (₹50)</span>
            </button>
          </div>
        </div>
      )}


      {trips.length === 0 ? (
        <div className="p-12 rounded-3xl bg-[#080d1a] border border-white/[0.08] text-center max-w-md mx-auto space-y-5 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto shadow-inner">
            <MapPin className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white">No Trips Saved Yet</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-medium">
            Pick any destination and watch the autonomous agent build your complete day-by-day map itinerary!
          </p>
          <Link
            href="/plan"
            className="inline-block px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all"
          >
            Create Your First Trip
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {trips.map((trip) => (
            <Link
              key={trip.id}
              href={`/trip/${trip.id}`}
              className="rounded-3xl overflow-hidden group flex flex-col justify-between bg-[#080d1a] border border-white/[0.08] hover:border-cyan-500/50 shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_45px_rgba(6,182,212,0.2)] hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Image Banner */}
              <div className="h-48 w-full bg-slate-900 relative overflow-hidden">
                {trip.destination.coverImage ? (
                  <img
                    src={trip.destination.coverImage}
                    alt={trip.destination.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-slate-950 to-slate-900" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/40 to-transparent" />

                <div className="absolute top-3 left-4 right-4 flex items-center justify-between">
                  {isAdmin && trip.userName && (
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-cyan-500/40 text-cyan-300 flex items-center gap-1">
                      <UserIcon className="w-3 h-3" />
                      <span>{trip.userName}</span>
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="font-extrabold text-lg flex items-center gap-2 drop-shadow-md">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    {trip.destination.name}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-slate-200 font-bold">
                    {trip.duration} Days
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3.5">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 border border-amber-500/25 capitalize">
                      💰 {trip.preferences.budget || 'Moderate'}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-cyan-300 border border-cyan-500/25 capitalize">
                      🏍️ {trip.preferences.transport || 'Bike'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mb-5 leading-relaxed font-medium">
                    {trip.destination.tagline || 'Customized AI Itinerary with verified route timings.'}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] text-xs">
                  <span className="text-cyan-400 font-bold flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    <span>View Itinerary</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleDelete(e, trip.id)}
                    className="p-2 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Delete Trip"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Credit Top-Up Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={() => {
          setShowPaymentModal(false);
          refreshUsage();
        }}
      />
    </div>
  );
}

