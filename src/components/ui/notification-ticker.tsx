import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle, Clock, AlertTriangle } from "lucide-react";

interface Notification {
  id: string;
  type: "resolved" | "pending" | "new";
  message: string;
  location: string;
  time: string;
}

const notifications: Notification[] = [
  { id: "1", type: "resolved", message: "Pothole fixed on MG Road", location: "Delhi", time: "2 min ago" },
  { id: "2", type: "new", message: "Street light issue reported", location: "Mumbai", time: "5 min ago" },
  { id: "3", type: "pending", message: "Garbage collection pending", location: "Bangalore", time: "10 min ago" },
  { id: "4", type: "resolved", message: "Water supply restored", location: "Chennai", time: "15 min ago" },
  { id: "5", type: "new", message: "Traffic signal malfunction", location: "Kolkata", time: "20 min ago" },
];

interface NotificationTickerProps {
  className?: string;
}

export const NotificationTicker = ({ className }: NotificationTickerProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % notifications.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "new":
        return <AlertTriangle className="h-4 w-4 text-saffron" />;
    }
  };

  const getStatusColor = (type: Notification["type"]) => {
    switch (type) {
      case "resolved":
        return "text-success";
      case "pending":
        return "text-yellow-600";
      case "new":
        return "text-saffron";
    }
  };

  const current = notifications[currentIndex];

  return (
    <div className={cn(
      "bg-white border border-border rounded-lg p-4 shadow-card govt-card overflow-hidden",
      className
    )}>
      <div className="flex items-center space-x-3 animate-slide-up">
        {getIcon(current.type)}
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 text-sm font-govt">
            <span className="font-medium text-navy-govt">
              🔴 LIVE UPDATE
            </span>
            <span className="text-muted-foreground">|</span>
            <span className={cn("font-medium", getStatusColor(current.type))}>
              {current.type.toUpperCase()}
            </span>
          </div>
          
          <p className="text-foreground font-govt font-medium truncate">
            {current.message}
          </p>
          
          <div className="flex items-center space-x-2 text-xs text-muted-foreground font-govt">
            <span>📍 {current.location}</span>
            <span>•</span>
            <span>{current.time}</span>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground font-govt">
          {currentIndex + 1}/{notifications.length}
        </div>
      </div>
      
      {/* Progress indicator */}
      <div className="mt-3 w-full bg-gray-200 rounded-full h-1">
        <div 
          className="bg-saffron h-1 rounded-full transition-all duration-4000 ease-linear"
          style={{ 
            width: `${((currentIndex + 1) / notifications.length) * 100}%`,
            animation: "pulse 4s ease-in-out infinite"
          }}
        />
      </div>
    </div>
  );
};