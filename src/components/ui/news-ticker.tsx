import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Globe, ExternalLink } from "lucide-react";

interface NewsItem {
  title: string;
  url: string;
  publishedAt: string;
  source: string;
}

interface NewsTickerProps {
  className?: string;
}

export const NewsTicker = ({ className }: NewsTickerProps) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fallback government news when API is not available
  const fallbackNews: NewsItem[] = [
    {
      title: "Digital India Initiative: New Online Services Launched for Citizens",
      url: "#",
      publishedAt: "2024-01-15",
      source: "PIB India"
    },
    {
      title: "PM Modi Launches National Education Policy Implementation",
      url: "#", 
      publishedAt: "2024-01-14",
      source: "Government of India"
    },
    {
      title: "Ayushman Bharat Scheme Benefits Over 50 Million Families",
      url: "#",
      publishedAt: "2024-01-13", 
      source: "Ministry of Health"
    },
    {
      title: "Make in India: Manufacturing Sector Shows 12% Growth",
      url: "#",
      publishedAt: "2024-01-12",
      source: "Ministry of Commerce"
    },
    {
      title: "Skill India Program Trains 2 Million Youth in Digital Skills",
      url: "#",
      publishedAt: "2024-01-11",
      source: "Ministry of Skill Development"
    }
  ];

  useEffect(() => {
    // For now, use fallback news. Later can integrate with News API
    setNews(fallbackNews);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (news.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % news.length);
      }, 4000);
      
      return () => clearInterval(interval);
    }
  }, [news.length]);

  if (loading) {
    return (
      <div className={cn("bg-saffron text-white p-2", className)}>
        <div className="container mx-auto flex items-center">
          <Globe className="w-5 h-5 mr-3 animate-spin" />
          <span className="font-govt">Loading latest government updates...</span>
        </div>
      </div>
    );
  }

  if (news.length === 0) return null;

  const currentNews = news[currentIndex];

  return (
    <div className={cn("bg-gradient-to-r from-saffron to-saffron/90 text-white p-2 overflow-hidden", className)}>
      <div className="container mx-auto flex items-center">
        <div className="flex items-center mr-4 flex-shrink-0">
          <Globe className="w-5 h-5 mr-2 animate-pulse" />
          <span className="font-govt font-semibold text-sm">BREAKING:</span>
        </div>
        
        <div className="flex-1 overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(0)` }}
          >
            <div className="flex items-center whitespace-nowrap animate-pulse">
              <span className="font-govt text-sm mr-4">
                {currentNews.title}
              </span>
              <span className="text-saffron-light text-xs mr-4">
                • {currentNews.source}
              </span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </div>
          </div>
        </div>
        
        <div className="flex space-x-1 ml-4">
          {news.map((_, index) => (
            <div
              key={index}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                index === currentIndex ? "bg-white" : "bg-white/40"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};