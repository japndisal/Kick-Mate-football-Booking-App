import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "KickMate — Football Booking App",
  description: "Find and book football events near you. Connect with athletes everywhere.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-[#0A0A0A] text-white font-['Jost',sans-serif]">
        <Navbar />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
