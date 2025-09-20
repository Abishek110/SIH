import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Calendar, Clock, ArrowRight, ExternalLink, 
  Newspaper, AlertCircle, TrendingUp, Users
} from "lucide-react";

interface NewsItem {
  id: string;
  category: "policy" | "announcement" | "achievement" | "update";
  title: string;
  summary: string;
  date: string;
  readTime: string;
  importance: "high" | "medium" | "normal";
  source: string;
  image?: string;
  link: string;
}

interface LatestNewsProps {
  className?: string;
}

export const LatestNews = ({ className }: LatestNewsProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  const newsItems: NewsItem[] = [
    {
      id: "1",
      category: "policy",
      title: "Digital India 2.0: Enhanced Citizen Services Launched",
      summary: "New digital infrastructure enables faster government service delivery with AI-powered assistance.",
      date: "2024-12-18",
      readTime: "3 min",
      importance: "high",
      source: "Ministry of Electronics & IT",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop",
      link: "#digital-india-2"
    },
    {
      id: "2",
      category: "announcement",
      title: "PM-KISAN Scheme Benefits Extended to 12 Crore Farmers",
      summary: "Direct income support reaches record number of beneficiaries with increased funding allocation.",
      date: "2024-12-17", 
      readTime: "2 min",
      importance: "high",
      source: "Ministry of Agriculture",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=200&fit=crop",
      link: "#pm-kisan-update"
    },
    {
      id: "3",
      category: "achievement",
      title: "India Ranks 2nd in Global Digital Payment Adoption",
      summary: "UPI transactions cross 12 billion monthly, solidifying India's leadership in fintech innovation.",
      date: "2024-12-16",
      readTime: "4 min", 
      importance: "medium",
      source: "RBI & NPCI",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop",
      link: "#upi-achievement"
    },
    {
      id: "4",
      category: "update",
      title: "New MyGov Platform Features for Enhanced Citizen Participation",
      summary: "Advanced discussion forums and AI-powered policy feedback tools now available for all users.",
      date: "2024-12-15",
      readTime: "2 min",
      importance: "normal",
      source: "MyGov Team",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop",
      link: "#mygov-features"
    },
    {
      id: "5",
      category: "policy",
      title: "National Education Policy Implementation Milestone",
      summary: "50,000+ schools successfully transitioned to NEP framework with improved learning outcomes.",
      date: "2024-12-14",
      readTime: "3 min",
      importance: "medium",
      source: "Ministry of Education",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=200&fit=crop",
      link: "#nep-milestone"
    },
    {
      id: "6",
      category: "announcement",
      title: "Ayushman Bharat Reaches 30 Crore Beneficiaries",
      summary: "World's largest health insurance scheme achieves historic coverage milestone with enhanced services.",
      date: "2024-12-13",
      readTime: "2 min",
      importance: "high",
      source: "Ministry of Health",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=200&fit=crop",
      link: "#ayushman-milestone"
    }
  ];

  const categories = [
    { id: "all", name: "All News", icon: <Newspaper className="h-4 w-4" /> },
    { id: "policy", name: "Policy", icon: <AlertCircle className="h-4 w-4" /> },
    { id: "announcement", name: "Announcements", icon: <TrendingUp className="h-4 w-4" /> },
    { id: "achievement", name: "Achievements", icon: <Users className="h-4 w-4" /> },
    { id: "update", name: "Updates", icon: <Clock className="h-4 w-4" /> }
  ];

  const getImportanceBadge = (importance: string) => {
    const importanceConfig = {
      "high": { color: "bg-red-100 text-red-800 border-red-200", label: "🔴 Breaking" },
      "medium": { color: "bg-orange-100 text-orange-800 border-orange-200", label: "📢 Important" },
      "normal": { color: "bg-blue-100 text-blue-800 border-blue-200", label: "📰 News" }
    };
    
    const config = importanceConfig[importance as keyof typeof importanceConfig];
    return (
      <Badge className={cn("text-xs font-govt", config.color)}>
        {config.label}
      </Badge>
    );
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "policy": "bg-gradient-to-r from-navy-govt to-blue-600",
      "announcement": "bg-gradient-to-r from-saffron to-orange-600", 
      "achievement": "bg-gradient-to-r from-green-govt to-green-600",
      "update": "bg-gradient-to-r from-purple-500 to-purple-600"
    };
    return colors[category as keyof typeof colors] || "bg-gradient-to-r from-gray-500 to-gray-600";
  };

  const filteredNews = selectedCategory === "all" 
    ? newsItems 
    : newsItems.filter(item => item.category === selectedCategory);

  return (
    <div className={className}>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-govt font-bold text-navy-govt dark:text-white mb-4">
          Latest Government News
        </h2>
        <p className="text-lg text-muted-foreground font-govt max-w-3xl mx-auto">
          Stay updated with the latest policies, announcements, and achievements from the Government of India
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "govt-primary" : "outline"}
            onClick={() => setSelectedCategory(category.id)}
            className="font-govt"
          >
            {category.icon}
            <span className="ml-2">{category.name}</span>
          </Button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((news, index) => (
          <Card 
            key={news.id}
            className="group overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer border-0"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Image */}
            {news.image && (
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3">
                  {getImportanceBadge(news.importance)}
                </div>
                <div className="absolute bottom-3 left-3">
                  <div className={cn(
                    "text-xs font-govt font-semibold text-white px-2 py-1 rounded",
                    getCategoryColor(news.category)
                  )}>
                    {news.category.toUpperCase()}
                  </div>
                </div>
              </div>
            )}

            <CardHeader className="pb-2">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2 text-xs text-muted-foreground font-govt">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(news.date).toLocaleDateString('en-IN')}</span>
                  <Clock className="h-3 w-3 ml-2" />
                  <span>{news.readTime}</span>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-saffron transition-colors" />
              </div>
              <CardTitle className="text-lg font-govt font-bold text-navy-govt dark:text-white group-hover:text-saffron transition-colors leading-tight">
                {news.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground font-govt mb-4 leading-relaxed">
                {news.summary}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="text-xs font-govt text-muted-foreground">
                  Source: {news.source}
                </div>
                <Button variant="ghost" size="sm" className="text-saffron hover:text-saffron-dark font-govt group">
                  Read More
                  <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* View All News */}
      <div className="text-center mt-12">
        <Button variant="govt-outline" size="lg" className="font-govt">
          <Newspaper className="w-5 h-5 mr-2" />
          View All Government News
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};