"use client";
import Link from "next/link";
import { MapPin, Clock, Users, Heart } from "lucide-react";
import { Event, getSpotsLeft } from "@/lib/data";
import { useState } from "react";

interface EventCardProps {
  event: Event;
  variant?: "default" | "featured" | "compact";
}

export default function EventCard({ event, variant = "default" }: EventCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeAnim, setLikeAnim] = useState(false);
  const spotsLeft = getSpotsLeft(event);
  const spotsPercent = (event.playersJoined / event.maxPlayers) * 100;

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    setLiked(!liked);
    setLikeAnim(true);
    setTimeout(() => setLikeAnim(false), 500);
  };

  if (variant === "compact") {
    return (
      <Link href={`/events/${event.id}`}>
        <div className="flex gap-3 p-3 bg-[#1A1A1A] rounded-xl border border-[#2E2E2E] hover:border-[#F97316]/30 hover:bg-[#242424] transition-all duration-200 group card-enter">
          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm text-white truncate group-hover:text-[#F97316] transition-colors duration-200">{event.title}</h4>
            <p className="text-xs text-gray-400 mt-0.5">{event.location}</p>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-gray-500">{event.timeStart} – {event.timeEnd}</span>
              <span className="text-xs font-bold text-[#F97316] group-hover:scale-110 inline-block transition-transform duration-200">${event.price}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link href={`/events/${event.id}`}>
        <div className="relative rounded-2xl overflow-hidden h-64 hover-lift group cursor-pointer card-enter">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="card-gradient absolute inset-0 group-hover:opacity-90 transition-opacity duration-300" />

          {/* Shimmer overlay on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: "linear-gradient(105deg, transparent 40%, rgba(249,115,22,0.08) 50%, transparent 60%)" }} />

          <button
            onClick={handleLike}
            className={`absolute top-3 right-3 p-2 glass rounded-full transition-all duration-200 hover:scale-110 ${likeAnim ? "animate-heartbeat" : ""}`}
          >
            <Heart size={16} className={`transition-all duration-300 ${liked ? "fill-[#F97316] text-[#F97316]" : "text-white"}`} />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
            <span className="text-xs font-bold px-2 py-0.5 orange-gradient rounded-full uppercase tracking-wider">{event.sport}</span>
            <h3 className="text-white font-black text-xl mt-1 leading-tight">{event.title}</h3>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-1 text-gray-300 text-xs">
                <MapPin size={11} />
                <span>{event.location}</span>
              </div>
              <span className="text-[#FBBF24] font-black text-lg">${event.price}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/events/${event.id}`}>
      <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden hover-lift group cursor-pointer border border-[#2E2E2E] hover:border-[#F97316]/40 transition-all duration-300 card-enter">
        <div className="relative h-48 overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="card-gradient absolute inset-0" />

          <div className="absolute top-3 left-3 animate-slide-right" style={{ animationDelay: "0.1s" }}>
            <span className="text-xs font-bold px-2 py-1 bg-[#F97316] text-white rounded-full uppercase tracking-wider">{event.level}</span>
          </div>

          <button
            onClick={handleLike}
            className={`absolute top-3 right-3 p-2 glass rounded-full transition-all duration-200 hover:scale-125 active:scale-95 ${likeAnim ? "animate-heartbeat" : ""}`}
          >
            <Heart size={15} className={`transition-all duration-300 ${liked ? "fill-[#F97316] text-[#F97316] drop-shadow-[0_0_6px_rgba(249,115,22,0.8)]" : "text-white"}`} />
          </button>

          <div className="absolute bottom-3 left-3">
            <span className="text-xl font-black text-[#FBBF24] drop-shadow-lg">${event.price}</span>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-white font-bold text-base leading-tight mb-2 group-hover:text-[#F97316] transition-colors duration-200">{event.title}</h3>
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <MapPin size={12} className="text-[#F97316] flex-shrink-0" />
              <span>{event.location}, {event.city}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Clock size={12} className="text-[#F97316] flex-shrink-0" />
              <span>{event.timeStart} – {event.timeEnd}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Users size={12} className="text-[#F97316] flex-shrink-0" />
              <span>{event.playersJoined}/{event.maxPlayers} players</span>
            </div>
          </div>

          {/* Animated progress bar */}
          <div className="mt-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-500">{spotsLeft} spots left</span>
              <span className="text-gray-500">{Math.round(spotsPercent)}% full</span>
            </div>
            <div className="h-1.5 bg-[#2E2E2E] rounded-full overflow-hidden">
              <div
                className="h-full orange-gradient rounded-full progress-animated"
                style={{ "--target-width": `${spotsPercent}%` } as React.CSSProperties}
              />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
