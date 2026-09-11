'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Trip, AdminUserSummary, AdminStats, Activity } from '@/types';
import { api } from '@/lib/api';
import {
  ShieldCheck,
  Users,
  Compass,
  MapPin,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  Filter,
  Sparkles,
  Loader2,
  AlertTriangle,
  User as UserIcon,
  Route,
  Utensils,
  Hotel as HotelIcon,
  RefreshCw,
  IndianRupee,
  Lock,
} from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const { user, isAdmin, loading: authLoading } = useAuth();

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [users, setUsers] = useState<AdminUserSummary[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedUserId, setSelectedUserId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTripId, setExpandedTripId] = useState<string | null>(null);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsData, tripsData, usersData] = await Promise.all([
        api.getAdminStats(),
        api.listTrips(),
        api.listUsers(),
      ]);
      setStats(statsData);
      setTrips(tripsData);
      setUsers(usersData);
    } catch (err) {
      console.error('Failed to load admin console data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      if (!isAdmin) {
        // Not authorized as admin
        return;
      }
      loadAdminData();
    }
  }, [authLoading, isAdmin]);

  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
        <p className="text-xs font-mono text-slate-400">Verifying administrator credentials...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 glass-panel rounded-3xl border border-red-500/30 text-center space-y-5 shadow-2xl">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 text-2xl">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Administrator Access Required</h2>
          <p className="text-xs text-slate-400 mt-1">
            You must be signed in with an Administrator account to view platform user activity itineraries.
          </p>
        </div>
        <Link
          href="/login"
          className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all"
        >
          Sign In as Administrator
        </Link>
      </div>
    );
  }

  // Filtered trips
  const filteredTrips = trips.filter((t) => {
    // User filter
    if (selectedUserId !== 'all' && t.userId !== selectedUserId) {
      return false;
    }
    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchDest = t.destination?.name?.toLowerCase().includes(q);
      const matchUser = t.userName?.toLowerCase().includes(q) || t.userEmail?.toLowerCase().includes(q);
      return matchDest || matchUser;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 animate-fade-in">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-7 border-b border-white/[0.08]">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Administrator Control Panel</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>Single Admin Policy Enforced (1/1 Maximum Active)</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            All User Activity Itineraries
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
            Real-time oversight of all generated travel schedules, user activities, free quota, and monetisation.
          </p>
        </div>

        <button
          type="button"
          onClick={loadAdminData}
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-[#0e1628] hover:bg-[#14203a] border border-white/[0.09] text-xs font-bold text-slate-300 hover:text-white flex items-center gap-2 transition-all shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* KPI Stats Overview Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Total Users
            </span>
            <span className="text-2xl font-black text-white">
              {stats?.totalUsers ?? users.length}
            </span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Platform Itineraries
            </span>
            <span className="text-2xl font-black text-white">
              {stats?.totalTrips ?? trips.length}
            </span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Route className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Scheduled Activities
            </span>
            <span className="text-2xl font-black text-white">
              {stats?.totalActivities ?? 0}
            </span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-[#0a0f1d]/90 to-emerald-950/20 flex items-center gap-4 shadow-sm shadow-emerald-500/10">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
              Paywall Revenue (₹50)
            </span>
            <span className="text-2xl font-black text-emerald-300">
              ₹{stats?.estimatedRevenue ?? 0}
            </span>
            <span className="text-[10px] text-slate-400 block font-medium">
              {stats?.totalPaidTrips ?? 0} paid itineraries beyond free quota
            </span>
          </div>
        </div>
      </div>


      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-[#0a0f1d]/90 border border-white/[0.08] mb-8 flex flex-col sm:flex-row items-center gap-4">
        {/* User filter selector */}
        <div className="relative w-full sm:w-64">
          <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400 pointer-events-none" />
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="w-full bg-[#070b14] text-white pl-10 pr-8 py-2.5 rounded-xl border border-white/[0.08] focus:outline-none focus:border-cyan-400 text-xs font-semibold appearance-none cursor-pointer"
          >
            <option value="all">All Users ({users.length})</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.email})
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        </div>

        {/* Text search */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by destination or traveler name..."
            className="w-full bg-[#070b14] text-white pl-10 pr-4 py-2.5 rounded-xl border border-white/[0.08] focus:outline-none focus:border-cyan-400 text-xs placeholder:text-slate-500"
          />
        </div>

        <span className="text-xs text-slate-400 whitespace-nowrap font-medium">
          Showing <strong className="text-white">{filteredTrips.length}</strong> itineraries
        </span>
      </div>

      {/* Itineraries & Activity Feeds */}
      {loading ? (
        <div className="py-20 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
          <p className="text-xs font-mono text-slate-400">Loading user activity itineraries...</p>
        </div>
      ) : filteredTrips.length === 0 ? (
        <div className="py-16 text-center glass-panel rounded-3xl border border-white/[0.08] p-8 space-y-3">
          <Compass className="w-12 h-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Itineraries Found</h3>
          <p className="text-xs text-slate-400">No user itineraries match the selected filters.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredTrips.map((trip) => {
            const isExpanded = expandedTripId === trip.id;
            let totalTripActivities = 0;
            trip.itinerary?.forEach((d) => {
              totalTripActivities += d.activities?.length || 0;
            });

            return (
              <div
                key={trip.id}
                className="glass-panel rounded-3xl border border-white/[0.09] bg-[#0a0f1d]/90 overflow-hidden shadow-xl hover:border-cyan-500/30 transition-all"
              >
                {/* Trip Card Header */}
                <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/[0.02]">
                  <div>
                    {/* User info badge */}
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold flex items-center gap-1.5">
                        <UserIcon className="w-3 h-3" />
                        <span>{trip.userName || 'Traveler'}</span>
                      </span>

                      {trip.userEmail && (
                        <span className="text-[11px] text-slate-400 font-mono">
                          {trip.userEmail}
                        </span>
                      )}

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                        ID: {trip.id}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                      <span>{trip.destination?.name}</span>
                      <span className="text-xs font-bold text-cyan-400 px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                        {trip.duration} Days
                      </span>
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        <span>Created {new Date(trip.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Route className="w-3.5 h-3.5 text-slate-500" />
                        <span>Mode: {trip.preferences?.transport?.toUpperCase() || 'BIKE'}</span>
                      </div>
                      <div className="flex items-center gap-1 text-emerald-300 font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{totalTripActivities} Total Scheduled Activities</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 self-end lg:self-center">
                    <button
                      type="button"
                      onClick={() => setExpandedTripId(isExpanded ? null : trip.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                        isExpanded
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                          : 'bg-[#0e1628] hover:bg-[#14203a] text-slate-300 hover:text-white border-white/[0.08]'
                      }`}
                    >
                      <span>{isExpanded ? 'Hide Activities' : 'Inspect Activities'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <Link
                      href={`/trip/${trip.id}`}
                      target="_blank"
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 hover:scale-105 transition-all"
                    >
                      <span>Open Interactive Map</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Expanded Activity Timeline */}
                {isExpanded && (
                  <div className="p-5 sm:p-7 border-t border-white/[0.08] bg-[#070b14]/90 space-y-6 animate-fade-in">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                      <Route className="w-4 h-4" />
                      <span>Complete Day-by-Day Activity Schedule</span>
                    </h4>

                    {trip.itinerary?.map((day) => (
                      <div
                        key={day.day}
                        className="p-4 rounded-2xl bg-[#0a0f1d] border border-white/[0.06] space-y-4"
                      >
                        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                          <span className="font-bold text-sm text-white">
                            Day {day.day}: {day.theme || 'Exploration & Sights'}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {day.activities?.length || 0} stops
                          </span>
                        </div>

                        {/* Activities list */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {day.activities?.map((act, idx) => (
                            <div
                              key={act.id}
                              className="p-3 rounded-xl bg-[#0e1628] border border-white/[0.06] flex items-start gap-3"
                            >
                              <div className="w-6 h-6 rounded-lg bg-cyan-500/15 text-cyan-300 font-black text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                                {idx + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h5 className="text-xs font-bold text-white truncate">{act.title}</h5>
                                  <span className="text-[10px] font-mono text-cyan-400 whitespace-nowrap">
                                    {act.startTime} - {act.endTime}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                                  {act.description}
                                </p>
                                {act.address && (
                                  <span className="text-[10px] text-slate-500 truncate block mt-1">
                                    📍 {act.address}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Registered Users Directory */}
      <div className="mt-16 pt-10 border-t border-white/[0.08]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Users className="w-5 h-5 text-cyan-400" />
              <span>Registered User Directory ({users.length})</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              All accounts registered on the TakeMeThere platform.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="p-4 rounded-2xl bg-[#0a0f1d] border border-white/[0.08] flex items-center justify-between gap-3 shadow-sm hover:border-cyan-500/30 transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                  u.role === 'admin'
                    ? 'bg-amber-500/15 border border-amber-500/30 text-amber-400'
                    : 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-400'
                }`}>
                  {u.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-white truncate">{u.name}</h4>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      u.role === 'admin'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {u.role.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono truncate block">
                    {u.email}
                  </span>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <span className="text-xs font-bold text-cyan-400 block">{u.tripCount} Trips</span>
                <span className="text-[10px] text-slate-500">
                  {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Active'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
