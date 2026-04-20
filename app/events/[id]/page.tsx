"use client";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, MapPin, Clock, Users, Calendar, Heart,
  Star, Share2, ChevronRight, CheckCircle, Zap
} from "lucide-react";
import { EVENTS, formatDate, getSpotsLeft } from "@/lib/data";
import EventCard from "@/components/EventCard";

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const event = EVENTS.find((e) => e.id === id);
  const [liked, setLiked] = useState(false);
  const [booked, setBooked] = useState(false);
  const [showModal, setShowModal] = useState(false);

  if (!event) return notFound();

  const spotsLeft = getSpotsLeft(event);
  const spotsPercent = (event.playersJoined / event.maxPlayers) * 100;
  const relatedEvents = EVENTS.filter((e) => e.sport === event.sport && e.id !== event.id).slice(0, 3);

  const handleBook = () => {
    setShowModal(true);
  };

  const confirmBooking = () => {
    setBooked(true);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Hero image */}
      <div className="relative h-72 sm:h-96 lg:h-[500px] overflow-hidden">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover scale-105 animate-[scaleIn_0.8s_ease-out_both]" />
        <div className="card-gradient absolute inset-0" />

        {/* Top actions */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between animate-slide-down">
          <Link
            href="/"
            className="p-2.5 glass rounded-xl text-white hover:bg-white/20 hover:-translate-x-1 active:scale-90 transition-all duration-200"
          >
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-2">
            <button className="p-2.5 glass rounded-xl text-white hover:bg-white/20 hover:rotate-12 transition-all duration-200">
              <Share2 size={18} />
            </button>
            <button
              onClick={() => setLiked(!liked)}
              className="p-2.5 glass rounded-xl transition-colors hover:bg-white/20"
            >
              <Heart size={18} className={liked ? "fill-[#F97316] text-[#F97316]" : "text-white"} />
            </button>
          </div>
        </div>

        {/* Players joined avatars */}
        <div className="absolute bottom-6 left-6 flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <img
                key={i}
                src={`https://i.pravatar.cc/32?img=${i + 10}`}
                alt=""
                className="w-8 h-8 rounded-full border-2 border-[#0A0A0A] object-cover"
              />
            ))}
          </div>
          <span className="text-white text-sm font-semibold">
            {event.playersJoined}+ Players Joined
          </span>
        </div>

        {/* Sport badge */}
        <div className="absolute bottom-6 right-6">
          <span className="px-3 py-1.5 orange-gradient text-white text-xs font-black rounded-full uppercase tracking-wider">
            {event.sport}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-[#1A1A1A] rounded-3xl p-6 sm:p-8 border border-[#2E2E2E] animate-slide-up">
          {/* Title & price */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight uppercase">
                {event.title}
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <Star size={14} className="fill-[#FBBF24] text-[#FBBF24]" />
                <span className="text-gray-400 text-sm">4.8 · {event.level}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="text-3xl font-black text-[#FBBF24]">${event.price}</span>
              <p className="text-gray-500 text-xs">per player</p>
            </div>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { icon: <Calendar size={18} className="text-[#F97316]" />, label: "Date", value: formatDate(event.date), sub: null, delay: "0ms" },
              { icon: <Clock size={18} className="text-[#F97316]" />, label: "Time", value: `${event.timeStart} – ${event.timeEnd}`, sub: null, delay: "60ms" },
              { icon: <MapPin size={18} className="text-[#F97316]" />, label: "Location", value: event.location, sub: event.city, delay: "120ms" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#242424] rounded-xl p-4 flex items-center gap-3 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(249,115,22,0.12)] transition-all duration-300 animate-scale-in"
                style={{ animationDelay: item.delay }}
              >
                <div className="w-10 h-10 bg-[#F97316]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide">{item.label}</p>
                  <p className="text-white font-semibold text-sm">{item.value}</p>
                  {item.sub && <p className="text-gray-500 text-xs">{item.sub}</p>}
                </div>
              </div>
            ))}
          </div>

          {/* Spots progress */}
          <div className="bg-[#242424] rounded-xl p-4 mb-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[#F97316]" />
                <span className="text-white font-semibold text-sm">Players</span>
              </div>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full animate-pop-in ${
                spotsLeft <= 3 ? "bg-red-500/20 text-red-400" : "bg-[#F97316]/20 text-[#F97316]"
              }`}>
                {spotsLeft} spots left
              </span>
            </div>
            <div className="h-2.5 bg-[#2E2E2E] rounded-full overflow-hidden mb-2">
              <div
                className="h-full orange-gradient rounded-full progress-animated"
                style={{ "--target-width": `${spotsPercent}%` } as React.CSSProperties}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{event.playersJoined} joined</span>
              <span>{event.maxPlayers} max</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-white font-black text-lg mb-3 uppercase tracking-wide">About Event</h2>
            <p className="text-gray-400 leading-relaxed text-sm">{event.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {event.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-[#242424] border border-[#2E2E2E] text-gray-300 text-xs rounded-full font-semibold">
                #{tag}
              </span>
            ))}
          </div>

          {/* Organizer */}
          <div className="flex items-center gap-3 p-4 bg-[#242424] rounded-xl mb-6">
            <img src={event.organizerAvatar} alt={event.organizer} className="w-12 h-12 rounded-full border-2 border-[#F97316] object-cover" />
            <div className="flex-1">
              <p className="text-gray-500 text-xs uppercase tracking-wide">Organized by</p>
              <p className="text-white font-bold">{event.organizer}</p>
            </div>
            <button className="px-3 py-1.5 border border-[#F97316] text-[#F97316] text-xs font-bold rounded-lg hover:bg-[#F97316]/10 transition-colors">
              Follow
            </button>
          </div>

          {/* What's included */}
          <div className="mb-8">
            <h2 className="text-white font-black text-lg mb-3 uppercase tracking-wide">What&apos;s Included</h2>
            <div className="grid grid-cols-2 gap-2">
              {["Equipment provided", "Referee included", "Water & refreshments", "Post-game stats"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-400">
                  <CheckCircle size={14} className="text-[#F97316] flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Book button */}
          <div className="sticky bottom-0 bg-[#1A1A1A] -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-6 border-t border-[#2E2E2E] rounded-b-3xl">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-gray-500 text-xs">Total price</p>
                <p className="text-white font-black text-2xl">${event.price}</p>
              </div>
              <button
                onClick={handleBook}
                disabled={booked}
                className={`ripple-container flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-black text-lg uppercase tracking-wider transition-all duration-300 ${
                  booked
                    ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 animate-bounce-in"
                    : "orange-gradient text-white hover:opacity-90 hover:scale-[1.02] active:scale-95 pulse-glow"
                }`}
              >
                {booked ? (
                  <><CheckCircle size={20} className="animate-pop-in" /> Booked!</>
                ) : (
                  <><Zap size={20} /> Join Event — ${event.price} {">>"}</>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Related events */}
        {relatedEvents.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-black text-xl uppercase tracking-wide">More {event.sport}</h2>
              <Link href="/" className="flex items-center gap-1 text-[#F97316] text-sm font-bold hover:opacity-80">
                See All <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedEvents.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        )}
        <div className="h-8" />
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="w-full sm:max-w-md bg-[#1A1A1A] rounded-t-3xl sm:rounded-3xl p-8 border border-[#2E2E2E] animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-1 bg-[#2E2E2E] rounded-full mx-auto mb-6 sm:hidden" />
            <h3 className="text-white font-black text-2xl mb-2 uppercase">Confirm Booking</h3>
            <p className="text-gray-400 text-sm mb-6">You&apos;re about to join <span className="text-white font-bold">{event.title}</span></p>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Event Fee</span>
                <span className="text-white font-bold">${event.price}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Service Fee</span>
                <span className="text-white font-bold">$5</span>
              </div>
              <div className="h-px bg-[#2E2E2E]" />
              <div className="flex justify-between text-sm">
                <span className="text-white font-bold">Total</span>
                <span className="text-[#F97316] font-black text-lg">${event.price + 5}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 border border-[#2E2E2E] text-gray-400 font-bold rounded-xl hover:border-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmBooking}
                className="flex-1 py-3 orange-gradient text-white font-black rounded-xl hover:opacity-90 transition-opacity"
              >
                Confirm & Pay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
