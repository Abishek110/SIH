import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  TrendingUp, Users, FileText, Globe, 
  Activity, Zap, Target, Award, BarChart3
} from "lucide-react";

interface MetricData {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  description: string;
  lastUpdated: string;
}

interface RealTimeMetricsProps {
  className?: string;
}

export const RealTimeMetrics = ({ className }: RealTimeMetricsProps) => {
  const [metrics, setMetrics] = useState<MetricData[]>([
    {
      id: "active-citizens",
      title: "Active Citizens Online",
      value: "2,845,672",
      change: "+12.3%",
      changeType: "positive",
      icon: <Users className="h-6 w-6" />,
      description: "Citizens currently using government digital services",
      lastUpdated: "Just now"
    },
    {
      id: "policy-discussions",
      title: "Active Policy Discussions", 
      value: "1,247",
      change: "+8.7%",
      changeType: "positive",
      icon: <FileText className="h-6 w-6" />,
      description: "Ongoing policy consultations and public feedback",
      lastUpdated: "2 min ago"
    },
    {
      id: "digital-transactions",
      title: "Digital Transactions Today",
      value: "₹45,632 Cr",
      change: "+15.2%",
      changeType: "positive", 
      icon: <Zap className="h-6 w-6" />,
      description: "UPI and digital payment volume processed today",
      lastUpdated: "1 min ago"
    },
    {
      id: "services-completed",
      title: "Services Completed",
      value: "8,94,325",
      change: "+6.1%",
      changeType: "positive",
      icon: <Target className="h-6 w-6" />,
      description: "Government services successfully delivered today",
      lastUpdated: "3 min ago"
    },
    {
      id: "citizen-feedback",
      title: "Feedback Submissions",
      value: "12,456",
      change: "+4.3%",
      changeType: "positive",
      icon: <Activity className="h-6 w-6" />,
      description: "Citizen feedback and suggestions received today",
      lastUpdated: "5 min ago"
    },
    {
      id: "scheme-enrollments",
      title: "New Scheme Enrollments",
      value: "34,789",
      change: "+22.1%",
      changeType: "positive",
      icon: <Award className="h-6 w-6" />,
      description: "Citizens enrolled in government schemes today",
      lastUpdated: "4 min ago"
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prevMetrics => 
        prevMetrics.map(metric => ({
          ...metric,
          value: generateRandomValue(metric.id),
          change: generateRandomChange(),
          lastUpdated: "Just now"
        }))
      );
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const generateRandomValue = (metricId: string): string => {
    const baseValues = {
      "active-citizens": Math.floor(2800000 + Math.random() * 100000),
      "policy-discussions": Math.floor(1200 + Math.random() * 100),
      "digital-transactions": Math.floor(45000 + Math.random() * 2000),
      "services-completed": Math.floor(890000 + Math.random() * 20000),
      "citizen-feedback": Math.floor(12000 + Math.random() * 1000),
      "scheme-enrollments": Math.floor(34000 + Math.random() * 2000)
    };

    const value = baseValues[metricId as keyof typeof baseValues];
    
    if (metricId === "digital-transactions") {
      return `₹${(value / 100).toFixed(0)} Cr`;
    }
    
    return value.toLocaleString('en-IN');
  };

  const generateRandomChange = (): string => {
    const change = (Math.random() * 20 + 1).toFixed(1);
    return `+${change}%`;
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
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <h2 className="text-4xl font-govt font-bold text-navy-govt dark:text-white">
            Live Government Dashboard
          </h2>
        </div>
        <p className="text-lg text-muted-foreground font-govt max-w-3xl mx-auto">
          Real-time metrics showcasing India's digital governance in action
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <Card 
            key={metric.id}
            className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 border-0 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-saffron/10 to-transparent rounded-bl-full" />
            
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="p-2 bg-gradient-to-r from-saffron/20 to-orange-500/20 rounded-lg backdrop-blur-sm">
                  <div className="text-saffron">
                    {metric.icon}
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <Badge className={cn("text-xs font-govt", getChangeColor(metric.changeType))}>
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {metric.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-govt">
                    {metric.lastUpdated}
                  </span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <CardTitle className="text-2xl font-govt font-bold text-navy-govt dark:text-white group-hover:text-saffron transition-colors">
                    {metric.value}
                  </CardTitle>
                  <h3 className="text-sm font-govt font-medium text-foreground mt-1">
                    {metric.title}
                  </h3>
                </div>
                
                <p className="text-xs text-muted-foreground font-govt leading-relaxed">
                  {metric.description}
                </p>

                {/* Progress Indicator */}
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs font-govt text-muted-foreground mb-1">
                    <span>Activity Level</span>
                    <span>High</span>
                  </div>
                  <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-saffron to-orange-500 rounded-full animate-pulse"
                      style={{ width: `${70 + Math.random() * 30}%` }}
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

      {/* Summary Stats */}
      <div className="mt-12 bg-gradient-to-r from-saffron/5 to-green-govt/5 dark:from-saffron/10 dark:to-green-govt/10 rounded-2xl p-8">
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-govt font-bold text-navy-govt dark:text-white mb-2">
              99.7%
            </div>
            <div className="text-sm text-muted-foreground font-govt">
              System Uptime
            </div>
          </div>
          <div>
            <div className="text-3xl font-govt font-bold text-navy-govt dark:text-white mb-2">
              &lt;2s
            </div>
            <div className="text-sm text-muted-foreground font-govt">
              Avg Response Time
            </div>
          </div>
          <div>
            <div className="text-3xl font-govt font-bold text-navy-govt dark:text-white mb-2">
              28 States
            </div>
            <div className="text-sm text-muted-foreground font-govt">
              & UTs Connected
            </div>
          </div>
          <div>
            <div className="text-3xl font-govt font-bold text-navy-govt dark:text-white mb-2">
              24/7
            </div>
            <div className="text-sm text-muted-foreground font-govt">
              Service Availability
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};