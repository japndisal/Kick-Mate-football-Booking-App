"use client";
import { useState } from "react";
import { ArrowLeft, Upload, MapPin, Clock, Users, DollarSign, CheckCircle } from "lucide-react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/data";

const LEVELS = ["Beginner", "Intermediate", "Advanced", "All Levels"];

export default function CreateEventPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    sport: "Football",
    location: "",
    city: "",
    date: "",
    timeStart: "",
    timeEnd: "",
    maxPlayers: "10",
    price: "",
    level: "All Levels",
    description: "",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
        <div className="text-center animate-slide-up">
          <div className="w-24 h-24 orange-gradient rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-white" />
          </div>
          <h2 className="text-white font-black text-3xl uppercase mb-3">Event Created!</h2>
          <p className="text-gray-400 mb-8 max-w-sm">
            Your event <span className="text-white font-bold">&ldquo;{form.title}&rdquo;</span> has been published and is live for players to join.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/" className="px-6 py-3 bg-[#1A1A1A] border border-[#2E2E2E] text-white font-bold rounded-xl hover:border-[#F97316]/50 transition-colors">
              View Events
            </Link>
            <button
              onClick={() => { setSubmitted(false); setForm({ title: "", sport: "Football", location: "", city: "", date: "", timeStart: "", timeEnd: "", maxPlayers: "10", price: "", level: "All Levels", description: "" }); }}
              className="px-6 py-3 orange-gradient text-white font-black rounded-xl hover:opacity-90 transition-opacity"
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/" className="p-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={22} />
          </Link>
          <h1 className="text-white font-black text-xl uppercase tracking-wider">Create Event</h1>
          <div className="w-9" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Image upload */}
        <div className="mb-6">
          <div className="h-48 bg-[#1A1A1A] border-2 border-dashed border-[#2E2E2E] rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-[#F97316]/50 transition-colors cursor-pointer group">
            <div className="w-14 h-14 bg-[#242424] rounded-xl flex items-center justify-center group-hover:bg-[#F97316]/10 transition-colors">
              <Upload size={24} className="text-gray-500 group-hover:text-[#F97316] transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-gray-400 font-semibold text-sm">Upload Event Photo</p>
              <p className="text-gray-600 text-xs mt-0.5">PNG, JPG up to 10MB</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">Event Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Urban Football Fest"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
            />
          </div>

          {/* Sport */}
          <div>
            <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">Sport *</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.filter((c) => c.sport).map((cat) => (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => update("sport", cat.label)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    form.sport === cat.label
                      ? "orange-gradient text-white"
                      : "bg-[#1A1A1A] text-gray-400 border border-[#2E2E2E] hover:text-white"
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">
                <MapPin size={11} className="inline mr-1" /> Venue / Ground *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Maple Grove Field"
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">City *</label>
              <input
                type="text"
                required
                placeholder="e.g. Los Angeles"
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">
                <Clock size={11} className="inline mr-1" /> Date *
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">Start Time *</label>
              <input
                type="time"
                required
                value={form.timeStart}
                onChange={(e) => update("timeStart", e.target.value)}
                className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">End Time *</label>
              <input
                type="time"
                required
                value={form.timeEnd}
                onChange={(e) => update("timeEnd", e.target.value)}
                className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Players & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">
                <Users size={11} className="inline mr-1" /> Max Players *
              </label>
              <input
                type="number"
                required
                min="2"
                max="100"
                placeholder="e.g. 22"
                value={form.maxPlayers}
                onChange={(e) => update("maxPlayers", e.target.value)}
                className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">
                <DollarSign size={11} className="inline mr-1" /> Price per Player ($) *
              </label>
              <input
                type="number"
                required
                min="0"
                placeholder="e.g. 120"
                value={form.price}
                onChange={(e) => update("price", e.target.value)}
                className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Skill Level */}
          <div>
            <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">Skill Level *</label>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => update("level", level)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    form.level === level
                      ? "orange-gradient text-white"
                      : "bg-[#1A1A1A] text-gray-400 border border-[#2E2E2E] hover:text-white"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1.5">About the Event</label>
            <textarea
              rows={4}
              placeholder="Describe your event — format, rules, what to bring..."
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className="w-full px-4 py-3.5 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl text-white text-sm focus:border-[#F97316] focus:outline-none transition-colors resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 orange-gradient text-white font-black text-lg uppercase tracking-widest rounded-2xl hover:opacity-90 active:scale-95 transition-all"
          >
            Publish Event →
          </button>
          <div className="h-4" />
        </form>
      </div>
    </div>
  );
}
