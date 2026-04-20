"use client";
import { useState, useMemo } from "react";
import { MapPin, Search, ChevronRight, Flame, Calendar, TrendingUp } from "lucide-react";
import Link from "next/link";
import { EVENTS } from "@/lib/data";
import EventCard from "@/components/EventCard";
import CategoryFilter from "@/components/CategoryFilter";

export default function HomePage() {
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const todayEvents = useMemo(() => {
    return EVENTS.filter((e) => {
      const matchCat = category === "All" || e.sport === category;
      const matchSearch =
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, searchQuery]);

  const featuredEvents = EVENTS.filter((e) => e.featured);
  const footballEvents = EVENTS.filter((e) => e.sport === "Football");

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        {/* Ambient glow blobs */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-10 animate-float"
          style={{ background: "radial-gradient(circle, #F97316 0%, transparent 70%)", animationDelay: "0s" }} />
        <div className="pointer-events-none absolute top-0 right-0 w-64 h-64 rounded-full opacity-5 animate-float"
          style={{ background: "radial-gradient(circle, #FBBF24 0%, transparent 70%)", animationDelay: "1.5s" }} />

        <div className="max-w-7xl mx-auto relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 animate-slide-down">
            <div>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                <MapPin size={14} className="text-[#F97316]" />
                <span>California, USA</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                <span className="relative inline-block">
                  <span className="relative z-10 px-2 bg-[#F97316] text-white">EVENTS</span>
                </span>{" "}
                AROUND YOU
              </h1>
            </div>
            <Link
              href="/search"
              className="p-3 bg-[#1A1A1A] rounded-xl border border-[#2E2E2E] hover:border-[#F97316]/50 hover:bg-[#F97316]/5 transition-all duration-300 hover:rotate-6 active:scale-90"
            >
              <Search size={20} className="text-gray-400" />
            </Link>
          </div>

          {/* Search bar */}
          <div className="relative mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search events, locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-3 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-sm text-white placeholder-gray-500 focus:border-[#F97316] focus:outline-none transition-all duration-300"
            />
          </div>

          {/* Category filter */}
          <div className="animate-slide-up" style={{ animationDelay: "0.15s" }}>
            <CategoryFilter active={category} onChange={setCategory} />
          </div>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <Calendar size={18} />, value: "24", label: "Events Today", delay: "0ms" },
              { icon: <TrendingUp size={18} />, value: "1.2K", label: "Players Active", delay: "80ms" },
              { icon: <Flame size={18} />, value: "8", label: "Sports", delay: "160ms" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#1A1A1A] rounded-xl p-3 border border-[#2E2E2E] text-center animate-scale-in hover:border-[#F97316]/30 hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: stat.delay }}
              >
                <div className="text-[#F97316] flex justify-center mb-1">{stat.icon}</div>
                <div className="text-white font-black text-lg animate-count-up" style={{ animationDelay: stat.delay }}>{stat.value}</div>
                <div className="text-gray-500 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Events ── */}
      {category === "All" && !searchQuery && (
        <section className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4 animate-slide-right">
              <h2 className="text-white font-black text-xl uppercase tracking-wide">
                🔥 Featured
              </h2>
              <Link href="/search" className="flex items-center gap-1 text-[#F97316] text-sm font-bold hover:gap-2 transition-all duration-200">
                See All <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredEvents.map((event) => (
                <EventCard key={event.id} event={event} variant="featured" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Today's Events ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4 animate-slide-right" style={{ animationDelay: "0.05s" }}>
            <div className="flex items-center gap-2">
              <h2 className="text-white font-black text-xl uppercase tracking-wide">TODAY</h2>
              <span className="text-lg animate-float" style={{ animationDelay: "0.5s" }}>📅</span>
              {todayEvents.length > 0 && (
                <span className="px-2 py-0.5 bg-[#F97316]/20 text-[#F97316] text-xs font-bold rounded-full animate-pop-in">
                  {todayEvents.length}
                </span>
              )}
            </div>
            <Link href="/search" className="flex items-center gap-1 text-[#F97316] text-sm font-bold hover:gap-2 transition-all duration-200 uppercase tracking-wide">
              See All <ChevronRight size={14} />
            </Link>
          </div>

          {todayEvents.length === 0 ? (
            <div className="text-center py-16 animate-fade-in">
              <div className="text-5xl mb-4 animate-float">⚽</div>
              <p className="text-gray-400 font-semibold">No events found</p>
              <p className="text-gray-600 text-sm mt-1">Try a different category or search term</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {todayEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Football Picks ── */}
      {category === "All" && !searchQuery && (
        <section className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4 animate-slide-right" style={{ animationDelay: "0.1s" }}>
              <h2 className="text-white font-black text-xl uppercase tracking-wide">
                ⚽ Football Picks
              </h2>
              <Link href="/search" className="flex items-center gap-1 text-[#F97316] text-sm font-bold hover:gap-2 transition-all duration-200">
                See All <ChevronRight size={14} />
              </Link>
            </div>
            <div className="space-y-3">
              {footballEvents.slice(0, 4).map((event) => (
                <EventCard key={event.id} event={event} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Banner ── */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl orange-gradient p-8 text-center animate-scale-in pulse-glow">
            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full animate-spin-slow" />
            <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-white/10 rounded-full animate-float" style={{ animationDelay: "1s" }} />

            <h3 className="relative text-white font-black text-2xl sm:text-3xl mb-2 animate-slide-up">
              HOST YOUR OWN EVENT
            </h3>
            <p className="relative text-white/80 text-sm mb-6 max-w-md mx-auto">
              Organize a football match, invite friends, and connect with athletes in your area.
            </p>
            <Link
              href="/create"
              className="ripple-container inline-flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] text-white font-bold rounded-xl hover:bg-[#1A1A1A] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              Create Event →
            </Link>
          </div>
        </div>
      </section>

      <div className="h-8" />
    </div>
  );
}
