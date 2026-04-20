export type Sport = "Football" | "Cricket" | "Basketball" | "Tennis" | "Rugby";
export type EventLevel = "Beginner" | "Intermediate" | "Advanced" | "All Levels";

export interface Event {
  id: string;
  title: string;
  sport: Sport;
  image: string;
  price: number;
  location: string;
  city: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  playersJoined: number;
  maxPlayers: number;
  level: EventLevel;
  description: string;
  organizer: string;
  organizerAvatar: string;
  featured?: boolean;
  tags: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  points: number;
  icon: string;
  earned: boolean;
  color: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  points: number;
  streak: number;
  games: number;
  rank: number;
  badges: number;
  level: string;
}

export const CATEGORIES: { label: string; sport?: Sport; icon: string }[] = [
  { label: "All", icon: "⚽" },
  { label: "Football", sport: "Football", icon: "⚽" },
  { label: "Cricket", sport: "Cricket", icon: "🏏" },
  { label: "Basketball", sport: "Basketball", icon: "🏀" },
  { label: "Tennis", sport: "Tennis", icon: "🎾" },
  { label: "Rugby", sport: "Rugby", icon: "🏉" },
];

export const EVENTS: Event[] = [
  {
    id: "1",
    title: "Urban Football Fest",
    sport: "Football",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    price: 120,
    location: "Maple Grove Field",
    city: "California",
    date: "2026-05-25",
    timeStart: "17:30",
    timeEnd: "18:30",
    playersJoined: 10,
    maxPlayers: 22,
    level: "All Levels",
    description: "Join us for an exciting 6v6 match at Maple Grove Field. A perfect blend of competition and fun. Showcase your skills, meet new players, and enjoy a day of thrilling football action. Refreshments provided.",
    organizer: "Alex Morgan",
    organizerAvatar: "https://i.pravatar.cc/40?img=1",
    featured: true,
    tags: ["6v6", "Outdoor", "Competitive"],
  },
  {
    id: "2",
    title: "Local Legends League",
    sport: "Football",
    image: "https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?w=800&q=80",
    price: 150,
    location: "Oakwood Park",
    city: "California",
    date: "2026-05-25",
    timeStart: "20:00",
    timeEnd: "22:00",
    playersJoined: 14,
    maxPlayers: 20,
    level: "Intermediate",
    description: "Evening football league at Oakwood Park. Semi-competitive matches for intermediate players who want a consistent weekly game. Join now and earn your place in the local legends rankings!",
    organizer: "James Carter",
    organizerAvatar: "https://i.pravatar.cc/40?img=2",
    featured: false,
    tags: ["League", "Evening", "5v5"],
  },
  {
    id: "3",
    title: "Sunday Striker Showdown",
    sport: "Football",
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80",
    price: 80,
    location: "Riverbank Stadium",
    city: "Los Angeles",
    date: "2026-05-26",
    timeStart: "10:00",
    timeEnd: "12:00",
    playersJoined: 6,
    maxPlayers: 14,
    level: "Beginner",
    description: "Perfect for beginners and casual players. Sunday morning 7-a-side matches in a friendly environment. Coaches available for tips and guidance. No experience needed!",
    organizer: "Sarah Kim",
    organizerAvatar: "https://i.pravatar.cc/40?img=3",
    featured: false,
    tags: ["Beginner", "7v7", "Morning"],
  },
  {
    id: "4",
    title: "Pro Five-A-Side Cup",
    sport: "Football",
    image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&q=80",
    price: 200,
    location: "Elite Sports Arena",
    city: "San Francisco",
    date: "2026-05-28",
    timeStart: "14:00",
    timeEnd: "18:00",
    playersJoined: 18,
    maxPlayers: 20,
    level: "Advanced",
    description: "High-stakes 5-a-side tournament for advanced players. Cash prizes for top 3 teams. Medical staff on standby. Professional grade turf. Bring your A-game!",
    organizer: "Marcus Solis",
    organizerAvatar: "https://i.pravatar.cc/40?img=4",
    featured: true,
    tags: ["Tournament", "5v5", "Prize Money"],
  },
  {
    id: "5",
    title: "Women's Power Play League",
    sport: "Football",
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80",
    price: 100,
    location: "Greenfield Ground",
    city: "San Diego",
    date: "2026-05-29",
    timeStart: "09:00",
    timeEnd: "11:30",
    playersJoined: 8,
    maxPlayers: 16,
    level: "All Levels",
    description: "A dedicated football league for women of all skill levels. Empowering, inclusive, and competitive. Weekly matches with season standings and trophies for top performers.",
    organizer: "Lisa Fernandez",
    organizerAvatar: "https://i.pravatar.cc/40?img=5",
    featured: true,
    tags: ["Women", "League", "Inclusive"],
  },
  {
    id: "6",
    title: "Twilight Football Tournament",
    sport: "Football",
    image: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800&q=80",
    price: 175,
    location: "Night Owl Stadium",
    city: "Las Vegas",
    date: "2026-05-30",
    timeStart: "19:00",
    timeEnd: "23:00",
    playersJoined: 12,
    maxPlayers: 24,
    level: "Intermediate",
    description: "Floodlit evening tournament under the stars. Experience the thrill of night football with full stadium lighting. Group stages + knockout rounds. Epic vibes guaranteed.",
    organizer: "Derek Walsh",
    organizerAvatar: "https://i.pravatar.cc/40?img=6",
    featured: false,
    tags: ["Night", "Tournament", "Floodlit"],
  },
  {
    id: "7",
    title: "Kings of the Court Basketball",
    sport: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80",
    price: 90,
    location: "Downtown Courts",
    city: "New York",
    date: "2026-05-27",
    timeStart: "16:00",
    timeEnd: "18:00",
    playersJoined: 7,
    maxPlayers: 10,
    level: "All Levels",
    description: "3v3 and 5v5 basketball sessions open to all. Come play with the city's finest hoopers. Great atmosphere, competitive but friendly matches.",
    organizer: "Tyrone Jackson",
    organizerAvatar: "https://i.pravatar.cc/40?img=7",
    featured: false,
    tags: ["3v3", "5v5", "Outdoor"],
  },
  {
    id: "8",
    title: "Cricket Premier League",
    sport: "Cricket",
    image: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&q=80",
    price: 60,
    location: "Heritage Cricket Ground",
    city: "Chicago",
    date: "2026-05-31",
    timeStart: "08:00",
    timeEnd: "17:00",
    playersJoined: 20,
    maxPlayers: 22,
    level: "All Levels",
    description: "Full-day T20 cricket tournament. Teams of 11. Top scorer and best bowler awards. Traditional tea break included. Register your team today!",
    organizer: "Raj Patel",
    organizerAvatar: "https://i.pravatar.cc/40?img=8",
    featured: false,
    tags: ["T20", "Team", "Full Day"],
  },
];

export const BADGES: Badge[] = [
  { id: "1", name: "Defensive Wall", description: "Kept 10 clean sheets", points: 60, icon: "🛡️", earned: true, color: "#4B5563" },
  { id: "2", name: "Rising Star", description: "Scored 5 goals in first month", points: 24, icon: "⭐", earned: true, color: "#FBBF24" },
  { id: "3", name: "Hat-Trick Hero", description: "Scored 3 goals in one game", points: 75, icon: "🎩", earned: true, color: "#8B5CF6" },
  { id: "4", name: "Fair Play", description: "Completed 10 games without fouls", points: 90, icon: "🤝", earned: true, color: "#10B981" },
  { id: "5", name: "Assist King", description: "Made 20 assists total", points: 110, icon: "👑", earned: true, color: "#F97316" },
  { id: "6", name: "Iron Man", description: "Played 50 consecutive games", points: 200, icon: "💪", earned: false, color: "#6B7280" },
  { id: "7", name: "Legend", description: "Reached 500 total points", points: 500, icon: "🏆", earned: false, color: "#6B7280" },
];

export const USER: UserProfile = {
  name: "Max Hawkins",
  avatar: "https://i.pravatar.cc/80?img=11",
  points: 582,
  streak: 16,
  games: 20,
  rank: 29,
  badges: 8,
  level: "Gold",
};

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    weekday: "long",
  });
}

export function getSpotsLeft(event: Event) {
  return event.maxPlayers - event.playersJoined;
}
