import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  TrendingUp, DollarSign, Users, Activity,
  Globe, Zap, Building, BarChart3
} from "lucide-react";

interface LiveAPIData {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  description: string;
  source: string;
  lastUpdated: string;
}

interface LiveAPIStatsProps {
  className?: string;
}

export const LiveAPIStats = ({ className }: LiveAPIStatsProps) => {
  const [stats, setStats] = useState<LiveAPIData[]>([
    {
      id: "crypto-market",
      title: "Crypto Market Cap",
      value: "$2.1T",
      change: "+3.2%",
      changeType: "positive",
      icon: <DollarSign className="h-5 w-5" />,
      description: "Global cryptocurrency market capitalization",
      source: "CoinGecko API",
      lastUpdated: "Live"
    },
    {
      id: "active-developers",
      title: "GitHub Active Devs",
      value: "128.5M",
      change: "+12.8%",
      changeType: "positive", 
      icon: <Users className="h-5 w-5" />,
      description: "Active developers on GitHub globally",
      source: "GitHub API",
      lastUpdated: "Daily"
    },
    {
      id: "api-requests",
      title: "API Requests/sec",
      value: "847K",
      change: "+8.9%",
      changeType: "positive",
      icon: <Activity className="h-5 w-5" />,
      description: "Global API requests per second",
      source: "API Analytics",
      lastUpdated: "Real-time"
    },
    {
      id: "internet-users",
      title: "Internet Users",
      value: "5.4B",
      change: "+4.1%",
      changeType: "positive",
      icon: <Globe className="h-5 w-5" />,
      description: "Active internet users worldwide",
      source: "ITU Statistics",
      lastUpdated: "Monthly"
    }
  ]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => 
        prevStats.map(stat => ({
          ...stat,
          value: generateRandomValue(stat.id),
          change: generateRandomChange(),
          lastUpdated: stat.source.includes("Real-time") ? "Live" : stat.lastUpdated
        }))
      );
    }, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const generateRandomValue = (statId: string): string => {
    const baseValues = {
      "crypto-market": (2.0 + Math.random() * 0.3).toFixed(1) + "T",
      "active-developers": (128 + Math.random() * 5).toFixed(1) + "M",
      "api-requests": Math.floor(800 + Math.random() * 100) + "K",
      "internet-users": (5.3 + Math.random() * 0.2).toFixed(1) + "B"
    };
    
    return baseValues[statId as keyof typeof baseValues] || "0";
  };

  const generateRandomChange = (): string => {
    const change = (Math.random() * 15 + 1).toFixed(1);
    const isPositive = Math.random() > 0.2; // 80% chance positive
    return `${isPositive ? '+' : '-'}${change}%`;
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case "positive":
        return "text-green-600 bg-green-100 dark:bg-green-900/20";
      case "negative":
        return "text-red-600 bg-red-100 dark:bg-red-900/20";
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900/20";
    }
  };

  return (
    <div className={className}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card 
            key={stat.id}
            className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-saffron/10 to-transparent rounded-bl-full" />
            
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="p-2 bg-gradient-to-r from-saffron/20 to-orange-500/20 rounded-lg">
                    <div className="text-saffron">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <Badge className={cn("text-xs font-govt", getChangeColor(stat.changeType))}>
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.change}
                    </Badge>
                    <span className="text-xs text-muted-foreground font-govt">
                      {stat.lastUpdated}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-2xl font-govt font-bold text-navy-govt dark:text-white group-hover:text-saffron transition-colors">
                    {stat.value}
                  </div>
                  <h3 className="text-sm font-govt font-medium text-foreground">
                    {stat.title}
                  </h3>
                </div>
                
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-govt leading-relaxed">
                    {stat.description}
                  </p>
                  <p className="text-xs text-saffron font-govt font-medium">
                    via {stat.source}
                  </p>
                </div>

                {/* Progress Indicator */}
                <div className="pt-1">
                  <div className="w-full bg-muted h-1 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-saffron to-orange-500 rounded-full"
                      style={{ 
                        width: `${60 + Math.random() * 40}%`,
                        animation: "pulse 2s infinite"
                      }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>

            {/* Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-saffron/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Card>
        ))}
      </div>
    </div>
  );
};