import React from "react";
import { cn } from "@/lib/utils";

interface LiveFlagProps {
  className?: string;
  variant?: "header" | "background" | "strip";
}

export const LiveFlag = ({ className, variant = "strip" }: LiveFlagProps) => {
  if (variant === "background") {
    return (
      <div className={cn("fixed inset-0 -z-10 overflow-hidden", className)}>
        {/* Animated Flag Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-1/3 bg-gradient-to-r from-saffron via-saffron to-saffron/80 animate-flag-wave" />
          <div className="h-1/3 bg-gradient-to-r from-white via-gray-50 to-white animate-flag-wave delay-200" />
          <div className="h-1/3 bg-gradient-to-r from-green-govt via-green-govt to-green-govt/80 animate-flag-wave delay-500" />
        </div>
        
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-3">
          <div className="w-full h-full bg-gradient-to-br from-transparent via-saffron/10 to-green-govt/10 animate-pulse" />
        </div>
      </div>
    );
  }

  if (variant === "header") {
    return (
      <div className={cn("relative h-2 w-full overflow-hidden", className)}>
        <div className="absolute inset-0 flex">
          <div className="flex-1 bg-saffron animate-flag-wave" />
          <div className="flex-1 bg-white animate-flag-wave delay-100" />
          <div className="flex-1 bg-green-govt animate-flag-wave delay-200" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-flag-gradient" />
      </div>
    );
  }

  return (
    <div className={cn("relative h-6 w-full overflow-hidden rounded", className)}>
      <div className="absolute inset-0 grid grid-cols-3">
        <div className="bg-saffron animate-flag-wave opacity-90" />
        <div className="bg-white animate-flag-wave delay-75 opacity-90" />
        <div className="bg-green-govt animate-flag-wave delay-150 opacity-90" />
      </div>
      
      {/* Ashoka Chakra in center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-4 h-4 border-2 border-navy-govt rounded-full bg-white/80 animate-spin" 
             style={{ animationDuration: '8s' }}>
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-2 h-2 border border-navy-govt rounded-full" />
          </div>
        </div>
      </div>
      
      {/* Wave effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-flag-gradient opacity-50" />
    </div>
  );
};