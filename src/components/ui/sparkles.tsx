import React from "react";
import { cn } from "@/lib/utils";

interface SparklesProps {
  className?: string;
  count?: number;
}

export const Sparkles = ({ className, count = 15 }: SparklesProps) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-saffron rounded-full opacity-70"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `sparkle ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s`,
            transform: `scale(${0.5 + Math.random() * 0.5})`
          }}
        />
      ))}
    </div>
  );
};