import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedBackgroundProps {
  className?: string;
  intensity?: "subtle" | "medium" | "strong";
}

export const AnimatedBackground = ({ className, intensity = "subtle" }: AnimatedBackgroundProps) => {
  const intensityOpacity = {
    subtle: "opacity-15",
    medium: "opacity-25", 
    strong: "opacity-35"
  };

  return (
    <div className={cn("fixed inset-0 -z-10 overflow-hidden", className)}>
      {/* Main Flag Layers */}
      <div className={cn("absolute inset-0", intensityOpacity[intensity])}>
        {/* Saffron Layer */}
        <div 
          className="absolute top-0 left-0 w-full h-1/3 animate-flag-wave"
          style={{
            background: "linear-gradient(45deg, hsl(var(--saffron)) 0%, hsl(var(--saffron-light)) 50%, hsl(var(--saffron)) 100%)",
            backgroundSize: "400% 400%",
            animation: "flag-wave 6s ease-in-out infinite, gradient-shift 8s ease-in-out infinite"
          }}
        />
        
        {/* White Layer */}
        <div 
          className="absolute top-1/3 left-0 w-full h-1/3 animate-flag-wave"
          style={{
            background: "linear-gradient(45deg, hsl(0 0% 100%) 0%, hsl(0 0% 98%) 50%, hsl(0 0% 100%) 100%)",
            backgroundSize: "400% 400%",
            animation: "flag-wave 6s ease-in-out infinite 0.5s, gradient-shift 8s ease-in-out infinite 1s"
          }}
        />
        
        {/* Green Layer */}
        <div 
          className="absolute bottom-0 left-0 w-full h-1/3 animate-flag-wave"
          style={{
            background: "linear-gradient(45deg, hsl(var(--green-govt)) 0%, hsl(var(--green-light)) 50%, hsl(var(--green-govt)) 100%)",
            backgroundSize: "400% 400%",
            animation: "flag-wave 6s ease-in-out infinite 1s, gradient-shift 8s ease-in-out infinite 2s"
          }}
        />
      </div>

      {/* Ashoka Chakra Subtle Animation */}
      <div className="absolute inset-0 flex items-center justify-center opacity-8">
        <div 
          className="w-48 h-48 border border-navy-govt/20 rounded-full"
          style={{
            animation: "spin 30s linear infinite"
          }}
        >
          {/* Chakra Spokes */}
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-24 bg-navy-govt/10 origin-bottom"
              style={{
                transform: `rotate(${i * 15}deg)`,
                transformOrigin: '50% 100%',
                top: '0%',
                left: '50%',
                marginLeft: '-0.5px'
              }}
            />
          ))}
        </div>
      </div>

      {/* Dynamic Light Effects */}
      <div className="absolute inset-0">
        {/* Moving Light Rays */}
        <div 
          className="absolute top-0 left-0 w-full h-full opacity-20"
          style={{
            background: "linear-gradient(45deg, transparent 40%, hsl(var(--saffron) / 0.3) 50%, transparent 60%)",
            backgroundSize: "200% 200%",
            animation: "move-light 12s ease-in-out infinite"
          }}
        />
        
        <div 
          className="absolute top-0 left-0 w-full h-full opacity-15"
          style={{
            background: "linear-gradient(-45deg, transparent 40%, hsl(var(--green-govt) / 0.3) 50%, transparent 60%)",
            backgroundSize: "200% 200%",
            animation: "move-light 15s ease-in-out infinite reverse"
          }}
        />
      </div>

      {/* Particle Effect */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-saffron/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};