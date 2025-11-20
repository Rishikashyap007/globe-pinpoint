
"use client";

import { useState } from "react";
import Globe, { Location } from "./Globe";
import LocationPopup from "./LocationPopup";

// Positions (x, y) are percentage values on the globe circle
const sampleLocations: Location[] = [
  {
    id: "1",
    name: "Faouzi Ghoulam",
    description:
      "Professional footballer playing as a left-back. Known for his defensive skills and attacking contributions.",
    team: "Hatayspor",
    country: "Algeria",
    imageUrl:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=300&fit=crop",
    x: 46, // approximate positions over globe
    y: 40,
  },
  {
    id: "2",
    name: "Marcus Silva",
    description:
      "Dynamic midfielder with exceptional vision and passing ability. Team captain and playmaker.",
    team: "FC Barcelona",
    country: "Spain",
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
    x: 44,
    y: 35,
  },
  {
    id: "3",
    name: "Kenji Tanaka",
    description:
      "Striker with impressive goal-scoring record. Quick, agile, and clinical in front of goal.",
    team: "Tokyo FC",
    country: "Japan",
    imageUrl:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=300&fit=crop",
    x: 75,
    y: 42,
  },
  {
    id: "4",
    name: "Lucas Anderson",
    description:
      "Versatile defender with strong aerial ability. Leadership on and off the pitch.",
    team: "Melbourne Victory",
    country: "Australia",
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
    x: 78,
    y: 68,
  },
  {
    id: "5",
    name: "Raj Patel",
    description:
      "Goalkeeper with exceptional reflexes and shot-stopping ability. Rising star in Asian football.",
    team: "Mumbai City FC",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=300&fit=crop",
    x: 60,
    y: 45,
  },
  {
    id: "6",
    name: "Thomas Mueller",
    description:
      "Experienced midfielder known for tactical intelligence and precise passing.",
    team: "Bayern Munich",
    country: "Germany",
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
    x: 48,
    y: 32,
  },
  {
    id: "7",
    name: "Carlos Santos",
    description:
      "Winger with incredible dribbling skills and pace. Creates chances and scores spectacular goals.",
    team: "São Paulo FC",
    country: "Brazil",
    imageUrl:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=300&fit=crop",
    x: 32,
    y: 55,
  },
  {
    id: "8",
    name: "Ahmed Hassan",
    description:
      "Central midfielder with excellent ball control and vision. Key player in transition.",
    team: "Al-Nassr",
    country: "Saudi Arabia",
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
    x: 55,
    y: 42,
  },
];

export default function GlobeScene() {
  const [hoveredLocation, setHoveredLocation] = useState<Location | null>(null);
  const [popupPosition, setPopupPosition] = useState<
    { x: number; y: number } | undefined
  >();

  const handleLocationHover = (
    location: Location | null,
    position?: { x: number; y: number }
  ) => {
    setHoveredLocation(location);
    setPopupPosition(position);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black ">
      {/* Player card popup */}
      <LocationPopup location={hoveredLocation} position={popupPosition} />

      {/* Globe container */}
      <div className="relative w-full max-w-5xl aspect-[2/1] flex items-center justify-center">
        {/* soft background glow like the screenshot */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[70%] aspect-square rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_55%),#050509] blur-[1px]" />
        </div>

        {/* Actual globe (static, no dragging) + pins */}
        <div className="relative w-[70%] aspect-square overflow-hidden rounded-b-full">
          <Globe
            locations={sampleLocations}
            onLocationHover={handleLocationHover}
            className="relative z-10"
          />
        </div>
      </div>
    </div>
  );
}
