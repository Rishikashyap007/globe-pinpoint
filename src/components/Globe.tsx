
"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { cn } from "@/lib/utils";
import { Map, MapIcon, MapPin, MapPinCheckIcon } from "lucide-react";

export interface Location {
  id: string;
  name: string;
  description: string;
  team: string;
  country: string;
  imageUrl?: string;
  // position of pin on the globe circle (0–100 %)
  x: number;
  y: number;
}

interface GlobeProps {
  locations: Location[];
  onLocationHover?: (
    location: Location | null,
    position?: { x: number; y: number }
  ) => void;
  className?: string;
}

export default function Globe({
  locations,
  onLocationHover,
  className,
}: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Only draw a static globe – no rotation, no interaction.
  useEffect(() => {
    if (!canvasRef.current) return;

    let width = 0;

    const onResize = () => {
      if (!canvasRef.current) return;
      width = canvasRef.current.offsetWidth || 0;
    };

    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0, // fixed view – only one part of earth visible
      theta: 0.4,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 8,
      baseColor: [0.08, 0.08, 0.08],
      markerColor: [1, 1, 1],
      glowColor: [0.08, 0.08, 0.08],
      markers: [], // we draw our own pins in React
      onRender: (state) => {
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = "1";
      }
    }, 120);

    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* Globe canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-0 transition-opacity duration-500"
        style={{
          width: "100%",
          height: "100%",
          maxWidth: "100%",
          aspectRatio: "1",
        }}
      />

      {/* Pins overlayed on top of globe */}
      {locations.map((loc) => (
        <button
          key={loc.id}
          type="button"
          className="absolute -translate-x-1/2 -translate-y-1/2 group"
          style={{
            left: `${loc.x}%`,
            top: `${loc.y}%`,
          }}
          onMouseEnter={(e) =>
            onLocationHover?.(loc, { x: e.clientX, y: e.clientY })
          }
          onMouseLeave={() => onLocationHover?.(null)}
        >
          {/* Pin head */}
          {/* <div className="w-3 h-3 rounded-full bg-orange-500 border border-white shadow-[0_0_12px_rgba(248,113,56,0.9)] group-hover:scale-125 transition-transform" /> */}
          <MapPin
           className="w-3 h-3 rounded-full bg-orange-500 border border-white shadow-[0_0_12px_rgba(248,113,56,0.9)] group-hover:scale-125 transition-transform" />
        </button>
      ))}
    </div>
  );
}
