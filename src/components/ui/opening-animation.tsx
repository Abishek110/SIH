import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-selector";

interface OpeningAnimationProps {
  onComplete: () => void;
}

export const OpeningAnimation = ({ onComplete }: OpeningAnimationProps) => {
  const [stage, setStage] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 300),   // Flag unfurls faster
      setTimeout(() => setStage(2), 800),   // Ashoka Chakra appears
      setTimeout(() => setStage(3), 1200),  // Text appears sooner
      setTimeout(() => setStage(4), 2000),  // Fade to main content
      setTimeout(() => onComplete(), 2300)  // Complete animation faster
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-br from-navy-govt via-navy-govt/80 to-background">
      {/* Animated Flag Background */}
      <div className="absolute inset-0">
        {/* Saffron Band */}
        <div 
          className={cn(
            "absolute top-0 left-0 w-full bg-gradient-to-r from-saffron via-saffron-light to-saffron transition-all duration-1000",
            stage >= 1 ? "h-1/3 opacity-100" : "h-0 opacity-0"
          )}
          style={{
            background: stage >= 1 ? 
              "linear-gradient(45deg, hsl(var(--saffron)) 0%, hsl(var(--saffron-light)) 50%, hsl(var(--saffron)) 100%)" : 
              "transparent"
          }}
        />
        
        {/* White Band */}
        <div 
          className={cn(
            "absolute top-1/3 left-0 w-full bg-gradient-to-r from-white via-gray-50 to-white transition-all duration-1000 delay-200",
            stage >= 1 ? "h-1/3 opacity-100" : "h-0 opacity-0"
          )}
        />
        
        {/* Green Band */}
        <div 
          className={cn(
            "absolute bottom-0 left-0 w-full bg-gradient-to-r from-green-govt via-green-light to-green-govt transition-all duration-1000 delay-400",
            stage >= 1 ? "h-1/3 opacity-100" : "h-0 opacity-0"
          )}
        />

        {/* Ashoka Chakra */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className={cn(
              "relative transition-all duration-1000 delay-1000",
              stage >= 2 ? "opacity-100 scale-100" : "opacity-0 scale-0"
            )}
          >
            {/* Outer Circle */}
            <div className="w-32 h-32 border-4 border-navy-govt rounded-full bg-white/90 backdrop-blur-sm animate-spin-slow flex items-center justify-center">
              {/* Inner Spokes */}
              <div className="relative w-24 h-24">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-0.5 h-12 bg-navy-govt origin-bottom"
                    style={{
                      transform: `rotate(${i * 15}deg)`,
                      transformOrigin: '50% 100%',
                      top: '0%',
                      left: '50%',
                      marginLeft: '-1px'
                    }}
                  />
                ))}
                {/* Center Circle */}
                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-navy-govt rounded-full transform -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Effect Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="w-full h-full animate-wave-1"
          style={{
            background: "linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)",
            backgroundSize: "200% 200%"
          }}
        />
      </div>

      {/* Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className={cn(
            "text-center transition-all duration-800 delay-1000",
            stage >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 govt-heading drop-shadow-2xl">
            Civic Connect
          </h1>
          <div className="flex items-center justify-center gap-2 text-white">
            <div className="w-12 h-px bg-white" />
            <span className="text-sm font-medium drop-shadow-lg">भारत सरकार | GOVERNMENT OF INDIA</span>
            <div className="w-12 h-px bg-white" />
          </div>
        </div>
      </div>

      {/* Fade Out Overlay */}
      <div 
        className={cn(
          "absolute inset-0 bg-background transition-opacity duration-1000",
          stage >= 4 ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
};