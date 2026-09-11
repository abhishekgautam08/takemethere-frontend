'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Trip, Activity, OptimizationMetrics } from '@/types';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { TripHeader } from '@/components/trip/TripHeader';
import { DayTabs } from '@/components/trip/DayTabs';
import { Timeline } from '@/components/trip/Timeline';
import { TripMap } from '@/components/map/TripMap';
import { HotelRecommendationCard } from '@/components/trip/HotelRecommendationCard';
import { RestaurantRecommendationCard } from '@/components/trip/RestaurantRecommendationCard';
import { BikeRentalCard } from '@/components/trip/BikeRentalCard';
import { CarRentalCard } from '@/components/trip/CarRentalCard';
import { PublicTransitCard } from '@/components/trip/PublicTransitCard';
import { ModifyActivityModal } from '@/components/trip/ModifyActivityModal';
import { OptimizationModal } from '@/components/trip/OptimizationModal';
import { PhotoGalleryModal } from '@/components/trip/PhotoGalleryModal';
import { Loader2, ArrowLeft, ShieldCheck, User as UserIcon, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function TripPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.tripId as string;
  const { user, isAdmin } = useAuth();

  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState(1);
  const [activeActivityId, setActiveActivityId] = useState<string | null>(null);

  // Modals state
  const [selectedActivityToModify, setSelectedActivityToModify] = useState<Activity | null>(null);
  const [isModifyModalOpen, setIsModifyModalOpen] = useState(false);

  const [selectedActivityForGallery, setSelectedActivityForGallery] = useState<Activity | null>(null);

  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationMetrics, setOptimizationMetrics] = useState<OptimizationMetrics | null>(null);
  const [isOptimizationModalOpen, setIsOptimizationModalOpen] = useState(false);

  const [activeTransportTab, setActiveTransportTab] = useState<string>('bike');

  const fetchTrip = async () => {
    setErrorMsg(null);
    try {
      const data = await api.getTrip(tripId);
      setTrip(data);
      if (data.preferences?.transport) {
        setActiveTransportTab(data.preferences.transport);
      }
      if (data.itinerary?.[0]?.activities?.[0]) {
        setActiveActivityId(data.itinerary[0].activities[0].id);
      }
    } catch (err: any) {
      console.error('Failed to load trip', err);
      setErrorMsg(err.message || 'Failed to load trip');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tripId) {
      fetchTrip();
    }
  }, [tripId]);

  const handleOptimizeTrip = async () => {
    if (!trip || isOptimizing) return;
    setIsOptimizing(true);
    try {
      const result = await api.optimizeTrip(tripId);
      setTrip(result.trip);
      setOptimizationMetrics(result.optimization);
      setIsOptimizationModalOpen(true);
    } catch (err) {
      alert('Failed to optimize trip');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleModifyActivitySubmit = async (action: 'replace' | 'remove', prompt?: string) => {
    if (!selectedActivityToModify) return;
    try {
      const updatedTrip = await api.modifyActivity(
        tripId,
        activeDay,
        selectedActivityToModify.id,
        action,
        prompt
      );
      setTrip(updatedTrip);
    } catch (err) {
      alert('Failed to modify activity');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-cyan-400/30 animate-ping" />
          </div>
        </div>
        <p className="text-sm font-mono text-cyan-300 font-semibold tracking-wider uppercase">Synthesizing AI Itinerary...</p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 glass-panel rounded-3xl border border-red-500/30 text-center space-y-5 shadow-2xl animate-fade-in">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 text-2xl">
          <AlertCircle className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Access Restricted</h2>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{errorMsg}</p>
        </div>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/trips"
            className="px-5 py-2.5 rounded-xl bg-[#0e1628] border border-white/[0.08] text-xs font-bold text-slate-300 hover:text-white transition-all"
          >
            My Saved Trips
          </Link>
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold transition-all"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 glass-panel rounded-3xl border border-surface-border text-center space-y-5 shadow-2xl">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 text-2xl">
          ⚠️
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Trip Not Found</h2>
          <p className="text-xs text-slate-400 mt-1">The requested itinerary could not be located or has expired.</p>
        </div>
        <Link
          href="/plan"
          className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
        >
          Create a New Trip
        </Link>
      </div>
    );
  }

  const currentDayPlan = trip.itinerary.find((d) => d.day === activeDay) || trip.itinerary[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Admin Viewing Mode Banner */}
      {isAdmin && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg shadow-amber-500/10 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                  Administrator Viewing Mode
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-slate-300">
                  ID: {trip.id}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
                <span>Owner:</span>
                <strong className="text-white">{trip.userName || 'Unassigned Traveler'}</strong>
                {trip.userEmail && <span className="text-slate-400 font-mono">({trip.userEmail})</span>}
              </p>
            </div>
          </div>

          <Link
            href="/admin"
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-black text-xs hover:bg-amber-400 transition-all flex items-center gap-1.5 whitespace-nowrap shadow-sm"
          >
            <span>Back to Admin Console</span>
          </Link>
        </div>
      )}

      {/* Back Link */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/plan"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-300 transition-colors group px-3 py-1.5 rounded-lg hover:bg-surface-elevated border border-transparent hover:border-surface-border"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Plan Another Trip</span>
        </Link>
      </div>


      {/* Trip Header */}
      <TripHeader
        trip={trip}
        onOptimizeClick={handleOptimizeTrip}
        isOptimizing={isOptimizing}
      />

      {/* Recommended Hotels & Stays Section */}
      <HotelRecommendationCard
        hotels={trip.hotels}
        destinationName={trip.destination.name}
      />

      {/* Recommended Dining & Cafes Section */}
      <RestaurantRecommendationCard
        restaurants={trip.restaurants}
        destinationName={trip.destination.name}
      />

      {/* Local Transport & Rental Mobility Hub */}
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Local Mobility & Rental Options:
            </span>
          </div>
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-surface-card border border-surface-border shadow-md">
            <button
              type="button"
              onClick={() => setActiveTransportTab('bike')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTransportTab === 'bike'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm shadow-cyan-500/10'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <span>🏍️</span> <span>Bike / Scooter</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTransportTab('car')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTransportTab === 'car'
                  ? 'bg-blue-500/15 text-blue-300 border border-blue-500/30 shadow-sm shadow-blue-500/10'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <span>🚗</span> <span>Car & Cabs</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTransportTab('public')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTransportTab === 'public'
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm shadow-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <span>🚌</span> <span>City Bus & Metro</span>
            </button>
          </div>
        </div>

        {activeTransportTab === 'bike' && <BikeRentalCard rentals={trip.bikeRentals} />}
        {activeTransportTab === 'car' && <CarRentalCard rentals={trip.carRentals} />}
        {activeTransportTab === 'public' && <PublicTransitCard transit={trip.publicTransit} />}
      </div>

      {/* Main Split View: Timeline (Left) & Interactive Map (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Day Tabs & Timeline */}
        <div className="lg:col-span-7 flex flex-col">
          <DayTabs
            days={trip.itinerary}
            activeDay={activeDay}
            onSelectDay={(d) => {
              setActiveDay(d);
              const firstAct = trip.itinerary.find((day) => day.day === d)?.activities[0];
              if (firstAct) setActiveActivityId(firstAct.id);
            }}
          />

          {currentDayPlan && (
            <Timeline
              dayPlan={currentDayPlan}
              activeActivityId={activeActivityId}
              onSelectActivity={(id) => setActiveActivityId(id)}
              onChangeActivity={(activity) => {
                setSelectedActivityToModify(activity);
                setIsModifyModalOpen(true);
              }}
              onOpenGallery={(activity) => {
                setSelectedActivityForGallery(activity);
              }}
            />
          )}
        </div>

        {/* Right Column: Sticky Interactive Map */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 h-[500px] lg:h-[720px] w-full">
          <TripMap
            dayPlan={currentDayPlan}
            activeActivityId={activeActivityId}
            onSelectActivity={(id) => setActiveActivityId(id)}
          />
        </div>
      </div>

      {/* Modify Activity Dialog */}
      <ModifyActivityModal
        activity={selectedActivityToModify}
        dayNumber={activeDay}
        isOpen={isModifyModalOpen}
        onClose={() => {
          setIsModifyModalOpen(false);
          setSelectedActivityToModify(null);
        }}
        onSubmit={handleModifyActivitySubmit}
      />

      {/* Photo Gallery Modal */}
      <PhotoGalleryModal
        activity={selectedActivityForGallery}
        isOpen={Boolean(selectedActivityForGallery)}
        onClose={() => setSelectedActivityForGallery(null)}
      />

      {/* Optimization Modal */}
      <OptimizationModal
        metrics={optimizationMetrics}
        isOpen={isOptimizationModalOpen}
        onClose={() => setIsOptimizationModalOpen(false)}
      />
    </div>
  );
}
