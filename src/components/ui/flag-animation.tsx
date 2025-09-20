import React from "react";
import { cn } from "@/lib/utils";

interface FlagAnimationProps {
  className?: string;
}

export const FlagAnimation = ({ className }: FlagAnimationProps) => {
  return (
    <div className={cn("relative w-full h-32 overflow-hidden", className)}>
      <div className="absolute inset-0 bg-gradient-tricolor opacity-20 animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-r from-saffron/30 via-background to-green-govt/30 animate-pulse delay-300" />
      <div className="absolute inset-0">
        <div className="w-full h-1/3 bg-saffron/40 animate-pulse delay-100" />
        <div className="w-full h-1/3 bg-background/40 animate-pulse delay-200" />
        <div className="w-full h-1/3 bg-green-govt/40 animate-pulse delay-300" />
      </div>
    </div>
  );
};