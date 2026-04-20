"use client";
import { useState } from "react";
import { ArrowLeft, Settings, Flame, Star, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { USER, BADGES, EVENTS } from "@/lib/data";

export default function ProfilePage() {
  const [tab, setTab] = useState<"badges" | "games">("badges");
  const myGames = EVENTS.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-5 animate-float"
        style={{ background: "radial-gradient(circle, #F97316 0%, transparent 70%)" }} />

      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4 animate-slide-down">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/" className="p-2 text-gray-400 hover:text-white hover:rotate-[-8deg] transition-all duration-200">
            <ArrowLeft size={22} />
          </Link>
          <h1 className="text-white font-black text-xl uppercase tracking-wider">Profile</h1>
          <button className="p-2 text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300">
            <MoreHorizontal size={22} />
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile card */}
        <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2E2E2E] mb-4 animate-slide-up hover:border-[#F97316]/20 transition-colors duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              {/* Pulsing ring */}
              <div className="absolute inset-0 rounded-2xl border-2 border-[#F97316] animate-[orangePulse_2s_ease-in-out_infinite]" />
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#F97316] hover:scale-105 transition-transform duration-300">
                <img src={USER.avatar} alt={USER.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#F97316] rounded-full flex items-center justify-center animate-bounce-in pulse-glow">
                <Flame size={12} className="text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-white font-black text-2xl uppercase tracking-wide animate-slide-right">{USER.name}</h2>
              <div className="flex items-center gap-2 mt-1 animate-slide-right" style={{ animationDelay: "0.1s" }}>
                <span className="px-2 py-0.5 orange-gradient text-white text-xs font-black rounded-full pulse-glow">
                  {USER.points} pts
                </span>
                <span className="text-gray-500 text-xs">⚡ {USER.level} Level</span>
              </div>
            </div>
            <Link href="#" className="p-2 text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300">
              <Settings size={20} />
            </Link>
          </div>

          {/* Streak bar */}
          <div className="bg-[#242424] rounded-xl p-3 mb-5 flex items-center justify-between animate-slide-up" style={{ animationDelay: "0.15s" }}>
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-[#F97316] animate-float" style={{ animationDelay: "0.3s" }} />
              <span className="text-gray-400 text-sm font-semibold">Daily Streak</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-32 bg-[#2E2E2E] rounded-full overflow-hidden">
                <div
                  className="h-full orange-gradient rounded-full progress-animated"
                  style={{ "--target-width": "65%" } as React.CSSProperties}
                />
              </div>
              <span className="text-white font-black text-sm animate-pop-in" style={{ animationDelay: "0.8s" }}>{USER.streak} 🔥</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: "⚽", value: USER.games, label: "Games", delay: "0ms" },
              { icon: "🏆", value: `#${USER.rank}`, label: "Rank", delay: "80ms" },
              { icon: "🎖️", value: USER.badges, label: "Badges", delay: "160ms" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#242424] rounded-xl p-4 text-center animate-scale-in hover:-translate-y-1 hover:border hover:border-[#F97316]/30 transition-all duration-300 cursor-default"
                style={{ animationDelay: stat.delay }}
              >
                <div className="text-2xl mb-1 animate-float" style={{ animationDelay: stat.delay }}>{stat.icon}</div>
                <div className="text-white font-black text-xl animate-count-up" style={{ animationDelay: stat.delay }}>{stat.value}</div>
                <div className="text-gray-500 text-xs uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-[#1A1A1A] rounded-xl p-1 border border-[#2E2E2E] mb-4 animate-scale-in" style={{ animationDelay: "0.2s" }}>
          {(["badges", "games"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-lg font-bold text-sm uppercase tracking-wide transition-all duration-300 ${
                tab === t ? "orange-gradient text-white scale-[1.02]" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {t === "badges" ? "🎖 Badges" : "⚽ Games"}
            </button>
          ))}
        </div>

        {/* Badges tab */}
        {tab === "badges" && (
          <div className="space-y-3">
            {BADGES.map((badge, i) => (
              <div
                key={badge.id}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 card-enter hover:-translate-x-1 ${
                  badge.earned
                    ? "bg-[#1A1A1A] border-[#2E2E2E] hover:border-[#F97316]/40 hover:shadow-[0_4px_24px_rgba(249,115,22,0.1)]"
                    : "bg-[#1A1A1A]/50 border-[#2E2E2E]/50 opacity-40"
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform duration-300 ${badge.earned ? "hover:scale-110" : ""}`}
                  style={{
                    backgroundColor: badge.earned ? `${badge.color}20` : "#1a1a1a",
                    border: `1.5px solid ${badge.earned ? badge.color : "#2E2E2E"}`,
                    boxShadow: badge.earned ? `0 0 12px ${badge.color}30` : "none",
                  }}
                >
                  {badge.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-sm">{badge.name}</h3>
                  <p className="text-gray-500 text-xs mt-0.5">{badge.description}</p>
                </div>
                <div className="flex items-center gap-1 text-[#FBBF24] text-sm font-black flex-shrink-0">
                  <Star size={12} fill="currentColor" className={badge.earned ? "animate-float" : ""} style={{ animationDelay: `${i * 0.15}s` }} />
                  {badge.points}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Games tab */}
        {tab === "games" && (
          <div className="space-y-3">
            {myGames.map((event, idx) => (
              <Link key={event.id} href={`/events/${event.id}`}>
                <div
                  className="flex gap-3 p-4 bg-[#1A1A1A] rounded-xl border border-[#2E2E2E] hover:border-[#F97316]/30 hover:shadow-[0_4px_24px_rgba(249,115,22,0.1)] transition-all duration-300 group card-enter"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-bold text-sm truncate group-hover:text-[#F97316] transition-colors duration-200">{event.title}</h4>
                    <p className="text-gray-500 text-xs mt-0.5">{event.location}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs text-gray-600">{event.timeStart} – {event.timeEnd}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      idx === 0 ? "bg-yellow-500/20 text-yellow-400" : "bg-[#2E2E2E] text-gray-400"
                    }`}>
                      {idx === 0 ? "Joined" : "Played"}
                    </span>
                    <span className="text-[#F97316] font-black text-sm group-hover:scale-110 inline-block transition-transform duration-200">${event.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="h-8" />
      </div>
    </div>
  );
}
