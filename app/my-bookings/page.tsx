"use client";
import { useState } from "react";
import { ArrowLeft, Calendar, Clock, MapPin, CheckCircle, XCircle, Ticket } from "lucide-react";
import Link from "next/link";
import { EVENTS } from "@/lib/data";

const BOOKING_STATUS = ["All", "Upcoming", "Completed", "Cancelled"];

const mockBookings = EVENTS.slice(0, 5).map((e, i) => ({
  ...e,
  status: i === 0 ? "Upcoming" : i === 3 ? "Cancelled" : "Completed",
  bookingId: `KM-${1000 + i}`,
  bookedAt: "Apr 15, 2026",
}));

export default function MyBookingsPage() {
  const [filter, setFilter] = useState("All");

  const filtered = mockBookings.filter(
    (b) => filter === "All" || b.status === filter
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/" className="p-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={22} />
          </Link>
          <h1 className="text-white font-black text-xl uppercase tracking-wider">My Bookings</h1>
          <div className="w-9" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Total", value: mockBookings.length, color: "text-white" },
            { label: "Upcoming", value: mockBookings.filter(b => b.status === "Upcoming").length, color: "text-[#F97316]" },
            { label: "Completed", value: mockBookings.filter(b => b.status === "Completed").length, color: "text-yellow-400" },
          ].map((s) => (
            <div key={s.label} className="bg-[#1A1A1A] rounded-xl p-4 border border-[#2E2E2E] text-center">
              <div className={`font-black text-2xl ${s.color}`}>{s.value}</div>
              <div className="text-gray-500 text-xs uppercase tracking-wide mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {BOOKING_STATUS.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                filter === s
                  ? "orange-gradient text-white"
                  : "bg-[#1A1A1A] text-gray-400 border border-[#2E2E2E] hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Booking list */}
        <div className="space-y-4 animate-fade-in">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Ticket size={48} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 font-semibold">No bookings found</p>
            </div>
          ) : (
            filtered.map((booking) => (
              <div key={booking.id} className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#2E2E2E] hover:border-[#F97316]/30 transition-all">
                <div className="relative h-36">
                  <img src={booking.image} alt={booking.title} className="w-full h-full object-cover" />
                  <div className="card-gradient absolute inset-0" />
                  <div className="absolute top-3 right-3">
                    <span className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      booking.status === "Upcoming"
                        ? "bg-[#F97316] text-white"
                        : booking.status === "Completed"
                        ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}>
                      {booking.status === "Completed" ? <CheckCircle size={11} /> :
                       booking.status === "Cancelled" ? <XCircle size={11} /> : null}
                      {booking.status}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <h3 className="text-white font-black text-lg">{booking.title}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-500 text-xs font-mono">#{booking.bookingId}</span>
                    <span className="text-[#FBBF24] font-black">${booking.price}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Calendar size={12} className="text-[#F97316]" />
                      {new Date(booking.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Clock size={12} className="text-[#F97316]" />
                      {booking.timeStart} – {booking.timeEnd}
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400 col-span-2">
                      <MapPin size={12} className="text-[#F97316]" />
                      {booking.location}, {booking.city}
                    </div>
                  </div>
                  {booking.status === "Upcoming" && (
                    <div className="flex gap-2 mt-4">
                      <Link href={`/events/${booking.id}`} className="flex-1 py-2.5 text-center border border-[#2E2E2E] text-gray-300 text-sm font-bold rounded-xl hover:border-[#F97316]/50 transition-colors">
                        View Details
                      </Link>
                      <button className="flex-1 py-2.5 bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold rounded-xl hover:bg-red-500/20 transition-colors">
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
        <div className="h-8" />
      </div>
    </div>
  );
}
