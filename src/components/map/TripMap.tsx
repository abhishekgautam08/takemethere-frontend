'use client';

import { useEffect, useRef } from 'react';
import { Activity, DayPlan } from '@/types';
import { MapPin, Navigation, Maximize2 } from 'lucide-react';

interface TripMapProps {
  dayPlan?: DayPlan;
  activeActivityId: string | null;
  onSelectActivity: (activityId: string) => void;
}

export function TripMap({ dayPlan, activeActivityId, onSelectActivity }: TripMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const polylineRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    // Load Leaflet dynamically via CDN or window.L if available to avoid SSR issues
    const initLeaflet = async () => {
      // Inject Leaflet CSS if not already present
      if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      // Inject Leaflet script if not present
      if (!(window as any).L) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      const L = (window as any).L;
      if (!L || !mapContainerRef.current) return;

      if (!mapInstanceRef.current) {
        const centerLat = dayPlan?.activities[0]?.latitude || 26.9124;
        const centerLng = dayPlan?.activities[0]?.longitude || 75.7873;

        const map = L.map(mapContainerRef.current, {
          zoomControl: false,
        }).setView([centerLat, centerLng], 13);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
          maxZoom: 19,
        }).addTo(map);

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        mapInstanceRef.current = map;
      }

      const map = mapInstanceRef.current;

      // Clear existing markers & polylines
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (polylineRef.current) {
        polylineRef.current.remove();
        polylineRef.current = null;
      }

      if (!dayPlan?.activities || dayPlan.activities.length === 0) return;

      const latLngs: [number, number][] = [];

      dayPlan.activities.forEach((act, index) => {
        if (!act.latitude || !act.longitude) return;

        latLngs.push([act.latitude, act.longitude]);
        const isActive = act.id === activeActivityId;

        // Custom HTML Marker with Step Number
        const customIcon = L.divIcon({
          className: 'custom-map-pin',
          html: `
            <div class="relative flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-125">
              <div class="w-8 h-8 rounded-full ${
                isActive
                  ? 'bg-amber-400 ring-4 ring-amber-400/40 text-slate-950 scale-110 shadow-[0_0_15px_rgba(245,158,11,0.6)]'
                  : 'bg-cyan-400 ring-2 ring-slate-950 text-slate-950 shadow-[0_0_12px_rgba(0,242,254,0.4)]'
              } font-extrabold text-xs flex items-center justify-center">
                ${index + 1}
              </div>
              <div class="absolute -bottom-1 w-2 h-2 ${isActive ? 'bg-amber-400' : 'bg-cyan-400'} rotate-45"></div>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32],
        });

        const marker = L.marker([act.latitude, act.longitude], { icon: customIcon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: inherit; font-size: 12px; background: #0a0f1d; color: #f8fafc; border: 1px solid #1e293b; padding: 10px; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.8); min-width: 180px;">
              <strong style="display: block; font-size: 13px; font-weight: 700; color: #38bdf8; margin-bottom: 2px;">${index + 1}. ${act.title}</strong>
              <div style="color: #94a3b8; font-size: 11px; margin-bottom: 4px;">⏰ ${act.startTime} — ${act.endTime}</div>
              <p style="margin: 0; color: #cbd5e1; font-size: 11px; line-height: 1.4;">${act.description.slice(0, 90)}...</p>
            </div>
          `, {
            className: 'dark-leaflet-popup',
          });

        marker.on('click', () => {
          onSelectActivity(act.id);
        });

        if (isActive) {
          marker.openPopup();
        }

        markersRef.current.push(marker);
      });

      // Draw polyline connecting stops
      if (latLngs.length > 1) {
        polylineRef.current = L.polyline(latLngs, {
          color: '#00f2fe',
          weight: 4,
          opacity: 0.85,
          dashArray: '6, 8',
          lineCap: 'round',
        }).addTo(map);
      }

      // Fit bounds to show all markers of the day
      if (latLngs.length > 0) {
        const bounds = L.latLngBounds(latLngs);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
      }
    };

    initLeaflet();
  }, [dayPlan, activeActivityId, onSelectActivity]);

  return (
    <div className="w-full h-full relative rounded-3xl overflow-hidden glass-panel border border-surface-border shadow-2xl shadow-black/80">
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[420px] lg:min-h-full z-0 bg-[#06080F]" />

      {/* Floating Info Overlay */}
      <div className="absolute top-4 left-4 z-10 glass-panel px-4 py-2 rounded-xl border border-surface-border bg-surface-card/90 shadow-xl pointer-events-none flex items-center gap-2.5 text-xs backdrop-blur-md">
        <Navigation className="w-3.5 h-3.5 text-cyan-400" />
        <span className="font-semibold text-white tracking-tight">
          {dayPlan ? `Day ${dayPlan.day} Route (${dayPlan.activities.length} stops)` : 'Route Overview'}
        </span>
      </div>
    </div>
  );
}
