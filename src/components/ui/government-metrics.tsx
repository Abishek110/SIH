import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, Users, FileText, Globe, Database, Zap } from "lucide-react";

interface MetricCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  subtext: string;
  trend: string;
  color: string;
  bgColor: string;
}

const MetricCard = ({ icon, value, label, subtext, trend, color, bgColor }: MetricCardProps) => {
  return (
    <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={cn("p-3 rounded-lg", bgColor)}>
            <div className={cn("w-6 h-6", color)}>
              {icon}
            </div>
          </div>
          <div className="flex items-center space-x-1 text-green-600 text-sm font-semibold">
            <TrendingUp className="w-4 h-4" />
            <span>{trend}</span>
          </div>
        </div>
        
        <div className="space-y-1">
          <h3 className="text-3xl font-bold text-navy-govt dark:text-white">
            {value}
          </h3>
          <p className="text-lg font-govt font-semibold text-foreground">
            {label}
          </p>
          <p className="text-sm text-muted-foreground font-govt">
            {subtext}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export const GovernmentMetrics = () => {
  const [metrics, setMetrics] = useState({
    digitalUsers: "142.3M",
    govServices: "1,847",
    apiRequests: "2.8M",
    onlineUsers: "8.7M"
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        digitalUsers: `${(parseFloat(prev.digitalUsers) + Math.random() * 0.1).toFixed(1)}M`,
        govServices: `${parseInt(prev.govServices.replace(',', '')) + Math.floor(Math.random() * 3)}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','),
        apiRequests: `${(parseFloat(prev.apiRequests) + Math.random() * 0.1).toFixed(1)}M`,
        onlineUsers: `${(parseFloat(prev.onlineUsers) + Math.random() * 0.2).toFixed(1)}M`
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const metricsData = [
    {
      icon: <Users className="w-full h-full" />,
      value: metrics.digitalUsers,
      label: "Digital India",
      subtext: "Active users on government platforms nationwide",
      trend: "+12.4%",
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20"
    },
    {
      icon: <FileText className="w-full h-full" />,
      value: metrics.govServices,
      label: "Gov Services",
      subtext: "Online services available across all ministries",
      trend: "+8.7%",
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20"
    },
    {
      icon: <Database className="w-full h-full" />,
      value: `${metrics.apiRequests}/sec`,
      label: "API Requests",
      subtext: "Real-time government data access globally",
      trend: "+15.2%",
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20"
    },
    {
      icon: <Globe className="w-full h-full" />,
      value: metrics.onlineUsers,
      label: "Online Citizens",
      subtext: "Currently active on MyGov platform",
      trend: "+6.3%",
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20"
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricsData.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>
    </div>
  );
};