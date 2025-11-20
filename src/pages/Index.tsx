import GlobeScene from "@/components/GlobeScene";
import { Globe2 } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background to-background/95" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        {/* Header */}
        {/* <div className="text-center mb-8 md:mb-12 space-y-4 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4">
            <Globe2 className="w-4 h-4" />
            <span>Interactive Globe</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
            Global{" "}
            <span className="text-primary">
              Players
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Hover over the orange pins to discover players from around the world.
          </p>
        </div> */}

        {/* Globe */}
        <div className="w-full">
          <GlobeScene />
        </div>

        {/* Footer hint */}
        {/* <div className="mt-8 md:mt-12 text-center space-y-2 animate-fade-in">
          <p className="text-sm text-muted-foreground">
            Drag to rotate • Hover orange pins for player details
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-xs text-muted-foreground">
              {8} players worldwide
            </span>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Index;
