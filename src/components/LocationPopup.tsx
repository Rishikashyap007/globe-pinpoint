// import { Location } from "./Globe";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { MapPin } from "lucide-react";

// interface LocationPopupProps {
//   location: Location | null;
//   position?: { x: number; y: number };
// }

// export default function LocationPopup({ location, position }: LocationPopupProps) {
//   if (!location || !position) return null;

//   // Calculate popup position relative to viewport
//   const popupStyle = {
//     left: `${position.x}px`,
//     top: `${position.y - 180}px`, // Position above the cursor
//     transform: 'translateX(-50%)',
//   };

//   return (
//     <Card 
//       className="fixed w-72 z-50 animate-fade-in border-primary bg-card/95 backdrop-blur-md shadow-2xl pointer-events-none"
//       style={popupStyle}
//     >
//       <CardHeader className="pb-3 space-y-3">
//         {location.imageUrl && (
//           <div className="w-full h-32 rounded-lg overflow-hidden bg-secondary">
//             <img 
//               src={location.imageUrl} 
//               alt={location.name}
//               className="w-full h-full object-cover"
//             />
//           </div>
//         )}
//         <div className="space-y-1">
//           <h3 className="text-lg font-semibold text-foreground">{location.name}</h3>
//           <p className="text-sm text-muted-foreground">{location.team}</p>
//         </div>
//       </CardHeader>
//       <CardContent className="pt-0 space-y-2">
//         <div className="flex items-center gap-2 text-sm text-muted-foreground">
//           <MapPin className="w-4 h-4 text-primary" />
//           <span>{location.country}</span>
//         </div>
//         <p className="text-xs text-muted-foreground pt-2 border-t border-border">
//           {location.description}
//         </p>
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import { Location } from "./Globe";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface LocationPopupProps {
  location: Location | null;
  position?: { x: number; y: number };
}

export default function LocationPopup({
  location,
  position,
}: LocationPopupProps) {
  if (!location || !position) return null;

  // position is viewport coords from mouse
  const popupStyle: React.CSSProperties = {
    left: `${position.x}px`,
    top: `${position.y - 220}px`, // float above the pin
    transform: "translateX(-50%)",
  };

  return (
    <Card
      className="fixed w-72 z-50 animate-in fade-in-0 zoom-in-95 border border-neutral-700/80 bg-gradient-to-b from-neutral-900/95 via-neutral-950/95 to-black/95 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.8)] pointer-events-none rounded-2xl overflow-hidden"
      style={popupStyle}
    >
      <CardHeader className="pb-3 space-y-3">
        {location.imageUrl && (
          <div className="w-full h-40 rounded-xl overflow-hidden bg-neutral-800">
            <img
              src={location.imageUrl}
              alt={location.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-white">
            {location.name}
          </h3>
          <p className="text-sm text-neutral-300">{location.team}</p>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        <div className="flex items-center gap-2 text-sm text-neutral-300">
          <MapPin className="w-4 h-4 text-orange-400" />
          <span>{location.country}</span>
        </div>
        <p className="text-xs leading-relaxed text-neutral-400 pt-2 border-t border-neutral-800">
          {location.description}
        </p>
      </CardContent>
    </Card>
  );
}
