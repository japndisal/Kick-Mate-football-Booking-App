"use client";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EVENTS, CATEGORIES } from "@/lib/data";
import EventCard from "@/components/EventCard";

const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const SORT_OPTIONS = ["Newest", "Price: Low to High", "Price: High to Low", "Most Popular"];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [sport, setSport] = useState("All");
  const [level, setLevel] = useState("All Levels");
  const [sort, setSort] = useState("Newest");
  const [maxPrice, setMaxPrice] = useState(500);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let events = EVENTS.filter((e) => {
      const matchQuery = !query ||
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.location.toLowerCase().includes(query.toLowerCase()) ||
        e.city.toLowerCase().includes(query.toLowerCase());
      const matchSport = sport === "All" || e.sport === sport;
      const matchLevel = level === "All Levels" || e.level === level;
      const matchPrice = e.price <= maxPrice;
      return matchQuery && matchSport && matchLevel && matchPrice;
    });

    if (sort === "Price: Low to High") events = [...events].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") events = [...events].sort((a, b) => b.price - a.price);
    if (sort === "Most Popular") events = [...events].sort((a, b) => b.playersJoined - a.playersJoined);

    return events;
  }, [query, sport, level, maxPrice, sort]);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4 sticky top-16 bg-[#0A0A0A] z-20 border-b border-[#1A1A1A]">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Link href="/" className="p-2 text-gray-400 hover:text-white transition-colors flex-shrink-0">
              <ArrowLeft size={20} />
            </Link>
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                autoFocus
                placeholder="Search events, venues, cities..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-10 py-3 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-sm text-white placeholder-gray-500 focus:border-[#F97316] focus:outline-none transition-colors"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-xl border transition-colors flex-shrink-0 ${
                showFilters ? "bg-[#F97316]/10 border-[#F97316]/50 text-[#F97316]" : "bg-[#1A1A1A] border-[#2E2E2E] text-gray-400 hover:text-white"
              }`}
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>

          {/* Sport filter pills */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setSport(cat.label)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  sport === cat.label
                    ? "orange-gradient text-white"
                    : "bg-[#1A1A1A] text-gray-400 border border-[#2E2E2E] hover:text-white"
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Advanced filters */}
        {showFilters && (
          <div className="bg-[#1A1A1A] rounded-2xl p-5 border border-[#2E2E2E] mb-6 animate-slide-up">
            <h3 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">Filters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-2">Skill Level</label>
                <div className="flex flex-wrap gap-2">
                  {LEVELS.map((l) => (
                    <button
                      key={l}
                      onClick={() => setLevel(l)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        level === l ? "orange-gradient text-white" : "bg-[#242424] text-gray-400 border border-[#2E2E2E] hover:text-white"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-2">
                  Max Price: <span className="text-[#F97316]">${maxPrice}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="500"
                  step="10"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#F97316]"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>$0</span><span>$500</span>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-2">Sort By</label>
              <div className="flex flex-wrap gap-2">
                {SORT_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSort(s)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      sort === s ? "orange-gradient text-white" : "bg-[#242424] text-gray-400 border border-[#2E2E2E] hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-400 text-sm">
            <span className="text-white font-bold">{results.length}</span> events found
            {query && <span> for &ldquo;<span className="text-[#F97316]">{query}</span>&rdquo;</span>}
          </p>
        </div>

        {/* Results grid */}
        {results.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-400 font-bold text-lg">No events found</p>
            <p className="text-gray-600 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
        <div className="h-8" />
      </div>
    </div>
  );
}
