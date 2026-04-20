"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Search, Bell, Plus } from "lucide-react";

const navLinks = [
  { href: "/", label: "Events" },
  { href: "/my-bookings", label: "My Bookings" },
  { href: "/profile", label: "Profile" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[#2E2E2E] animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 relative">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <circle cx="20" cy="20" r="18" stroke="#F97316" strokeWidth="3" fill="none" />
                <line x1="4" y1="20" x2="36" y2="20" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                <path d="M12 20 C12 12 28 12 28 20" stroke="#F97316" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="text-white font-black text-lg tracking-wider">KICK</span>
              <span className="text-[#F97316] font-black text-lg tracking-wider">MATE</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
                  pathname === link.href
                    ? "text-[#F97316]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/search"
              className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#1A1A1A]"
            >
              <Search size={18} />
            </Link>
            <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#1A1A1A] relative">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#F97316] rounded-full" />
            </button>
            <Link
              href="/create"
              className="ripple-container flex items-center gap-2 px-4 py-2 orange-gradient text-white text-sm font-bold rounded-xl hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Plus size={16} />
              Create Event
            </Link>
            <Link href="/profile">
              <img
                src="https://i.pravatar.cc/32?img=11"
                alt="Profile"
                className="w-8 h-8 rounded-full border-2 border-[#F97316] object-cover"
              />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-400 hover:text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-[#2E2E2E] animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 rounded-xl font-semibold tracking-wide uppercase text-sm transition-colors ${
                  pathname === link.href
                    ? "bg-[#F97316]/10 text-[#F97316]"
                    : "text-gray-400 hover:text-white hover:bg-[#1A1A1A]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/create"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-4 py-3 orange-gradient text-white text-sm font-bold rounded-xl mt-2"
            >
              <Plus size={16} />
              Create Event
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
