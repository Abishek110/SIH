import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  TrendingUp, TrendingDown, Globe, Zap, 
  Users, Clock, AlertCircle, CheckCircle,
  Activity, BarChart3, Wifi, RefreshCw
} from "lucide-react";

interface LiveDataItem {
  id: string;
  title: string;
  value: string;
  change?: {
    value: string;
    trend: "up" | "down" | "neutral";
  };
  source: string;
  lastUpdated: string;
  status: "live" | "updated" | "offline";
  icon: React.ReactNode;
  color: string;
  description: string;
}

interface LiveDataFeedsProps {
  className?: string;
}

export const LiveDataFeeds = ({ className }: LiveDataFeedsProps) => {
  const [dataFeeds, setDataFeeds] = useState<LiveDataItem[]>([]);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulated live data - In real implementation, this would come from APIs
  const mockDataFeeds: LiveDataItem[] = [
    {
      id: "upi-transactions",
      title: "UPI Transactions Today",
      value: "₹45,67,890 Cr",
      change: { value: "+12.3%", trend: "up" },
      source: "NPCI Real-time",
      lastUpdated: "2 mins ago",
      status: "live",
      icon: <Zap className="h-5 w-5" />,
      color: "text-green-600",
      description: "Real-time UPI transaction volume across India"
    },
    {
      id: "air-quality",
      title: "National Air Quality Index",
      value: "156 AQI",
      change: { value: "-8 points", trend: "up" },
      source: "CPCB Live Data",
      lastUpdated: "5 mins ago", 
      status: "live",
      icon: <Activity className="h-5 w-5" />,
      color: "text-orange-600",
      description: "Average AQI across major Indian cities"
    },
    {
      id: "covid-vaccination",
      title: "COVID Vaccinations Total",
      value: "220.7 Cr+",
      change: { value: "+45,678", trend: "up" },
      source: "CoWIN Dashboard",
      lastUpdated: "1 hour ago",
      status: "updated",
      icon: <CheckCircle className="h-5 w-5" />,
      color: "text-blue-600",
      description: "Total COVID-19 vaccine doses administered"
    },
    {
      id: "digital-transactions",
      title: "Digital Payment Volume",
      value: "1,234.5 Cr",
      change: { value: "+18.7%", trend: "up" },
      source: "RBI Data",
      lastUpdated: "15 mins ago",
      status: "live",
      icon: <BarChart3 className="h-5 w-5" />,
      color: "text-purple-600",
      description: "Monthly digital payment transactions"
    },
    {
      id: "aadhaar-auth",
      title: "Aadhaar Authentications",
      value: "8.9 Cr/day",
      change: { value: "+5.2%", trend: "up" },
      source: "UIDAI Live",
      lastUpdated: "3 mins ago",
      status: "live", 
      icon: <Users className="h-5 w-5" />,
      color: "text-indigo-600",
      description: "Daily Aadhaar authentication requests"
    },
    {
      id: "power-generation",
      title: "Power Generation",
      value: "4,567 MW",
      change: { value: "-2.1%", trend: "down" },
      source: "Grid India",
      lastUpdated: "8 mins ago",
      status: "live",
      icon: <Zap className="h-5 w-5" />,
      color: "text-yellow-600",
      description: "Current national power generation capacity"
    },
    {
      id: "railway-passengers",
      title: "Railway Passengers Today",
      value: "2.3 Cr",
      change: { value: "+7.8%", trend: "up" },
      source: "Indian Railways",
      lastUpdated: "12 mins ago",
      status: "updated",
      icon: <Activity className="h-5 w-5" />,
      color: "text-red-600",
      description: "Daily passenger count across Indian Railways"
    },
    {
      id: "internet-users",
      title: "Active Internet Users",
      value: "82.5 Cr",
      change: { value: "+1.2%", trend: "up" },
      source: "TRAI Data",
      lastUpdated: "30 mins ago",
      status: "updated",
      icon: <Globe className="h-5 w-5" />,
      color: "text-cyan-600",
      description: "Total active internet subscribers in India"
    }
  ];

  useEffect(() => {
    // Initialize with mock data
    setDataFeeds(mockDataFeeds);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setDataFeeds(prevFeeds => 
        prevFeeds.map(feed => ({
          ...feed,
          lastUpdated: `${Math.floor(Math.random() * 30) + 1} mins ago`,
          value: updateValue(feed.value),
          change: feed.change ? {
            ...feed.change,
            value: generateRandomChange()
          } : undefined
        }))
      );
      setLastRefresh(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const updateValue = (currentValue: string): string => {
    // Simulate small changes in values
    const match = currentValue.match(/^(.*?)(\d+(?:,\d+)*(?:\.\d+)?)(.*?)$/);
    if (match) {
      const [, prefix, number, suffix] = match;
      const numValue = parseFloat(number.replace(/,/g, ''));
      const change = (Math.random() - 0.5) * 0.02; // ±1% change
      const newValue = numValue * (1 + change);
      return `${prefix}${newValue.toLocaleString('en-IN', { 
        maximumFractionDigits: suffix.includes('Cr') ? 1 : 0 
      })}${suffix}`;
    }
    return currentValue;
  };

  const generateRandomChange = (): string => {
    const isPositive = Math.random() > 0.3; // 70% chance of positive change
    const value = (Math.random() * 20).toFixed(1);
    return `${isPositive ? '+' : '-'}${value}%`;
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call delay
    setTimeout(() => {
      setDataFeeds(mockDataFeeds);
      setLastRefresh(new Date());
      setIsRefreshing(false);
    }, 1500);
  };

  const getStatusIndicator = (status: string) => {
    const statusConfig = {
      "live": { color: "bg-green-500", text: "Live", icon: <Wifi className="h-3 w-3" /> },
      "updated": { color: "bg-blue-500", text: "Updated", icon: <Clock className="h-3 w-3" /> },
      "offline": { color: "bg-gray-500", text: "Offline", icon: <AlertCircle className="h-3 w-3" /> }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <div className="flex items-center space-x-1 text-xs">
        <div className={cn("w-2 h-2 rounded-full", config.color, status === "live" && "animate-pulse")} />
        <span className="font-govt text-muted-foreground">{config.text}</span>
      </div>
    );
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-govt font-bold text-navy-govt dark:text-white mb-2">
            Live India Dashboard
          </h2>
          <p className="text-muted-foreground font-govt">
            Real-time data feeds from across India's digital infrastructure
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-muted-foreground font-govt">
            Last updated: {lastRefresh.toLocaleTimeString('en-IN')}
          </div>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className={cn(
              "p-2 rounded-lg border border-border hover:bg-muted transition-colors",
              isRefreshing && "animate-spin"
            )}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dataFeeds.map((feed, index) => (
          <Card 
            key={feed.id}
            className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-l-4 border-l-saffron"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className={cn("p-2 rounded-lg bg-muted/50", feed.color)}>
                  {feed.icon}
                </div>
                {getStatusIndicator(feed.status)}
              </div>
              <CardTitle className="text-sm font-govt text-muted-foreground leading-tight">
                {feed.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <div className="text-2xl font-govt font-bold text-foreground">
                    {feed.value}
                  </div>
                  {feed.change && (
                    <div className="flex items-center space-x-1 mt-1">
                      {getTrendIcon(feed.change.trend)}
                      <span className={cn(
                        "text-sm font-govt font-semibold",
                        feed.change.trend === "up" ? "text-green-600" : 
                        feed.change.trend === "down" ? "text-red-600" : "text-muted-foreground"
                      )}>
                        {feed.change.value}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground font-govt">
                    {feed.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs">
                    <Badge variant="outline" className="font-govt text-xs">
                      {feed.source}
                    </Badge>
                    <span className="text-muted-foreground font-govt">
                      {feed.lastUpdated}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Card className="bg-gradient-to-r from-saffron/5 to-green-govt/5 dark:from-saffron/10 dark:to-green-govt/10 border-saffron/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Activity className="h-5 w-5 text-saffron animate-pulse" />
              <h3 className="text-lg font-govt font-semibold text-foreground">
                Digital India in Real-Time
              </h3>
            </div>
            <p className="text-sm text-muted-foreground font-govt max-w-2xl mx-auto">
              These live data feeds showcase India's digital transformation journey. 
              From UPI transactions to digital governance, witness the pulse of a digitally empowered nation.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};