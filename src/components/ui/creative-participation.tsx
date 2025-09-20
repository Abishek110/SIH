import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Users, MessageSquare, Vote, PenTool, Mic, Camera,
  Target, Award, Lightbulb, Heart, Zap, Globe,
  ArrowRight, Calendar, MapPin, TrendingUp
} from "lucide-react";

interface ParticipationCard {
  id: string;
  category: "discussion" | "action" | "creative" | "initiative";
  title: string;
  description: string;
  participants: number;
  deadline?: string;
  location?: string;
  status: "active" | "trending" | "closing-soon" | "new";
  icon: React.ReactNode;
  bgGradient: string;
  tags: string[];
  impact: string;
}

interface CreativeParticipationProps {
  className?: string;
}

export const CreativeParticipation = ({ className }: CreativeParticipationProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  const participationOpportunities: ParticipationCard[] = [
    {
      id: "1",
      category: "discussion",
      title: "Climate Action Dialogue",
      description: "Join national conversation on sustainable development and climate solutions",
      participants: 15420,
      deadline: "Dec 31, 2024",
      status: "trending",
      icon: <Globe className="h-6 w-6" />,
      bgGradient: "from-green-500 to-emerald-600",
      tags: ["Environment", "Policy", "Future"],
      impact: "National Policy Input"
    },
    {
      id: "2", 
      category: "action",
      title: "Digital Literacy Drive",
      description: "Teach digital skills in your community and earn recognition",
      participants: 8934,
      location: "Pan India",
      status: "active",
      icon: <Zap className="h-6 w-6" />,
      bgGradient: "from-blue-500 to-cyan-600",
      tags: ["Education", "Technology", "Community"],
      impact: "1M+ Citizens Trained"
    },
    {
      id: "3",
      category: "creative",
      title: "Heritage Story Contest",
      description: "Share your local heritage through stories, photos, and videos",
      participants: 12567,
      deadline: "Jan 15, 2025",
      status: "new",
      icon: <Camera className="h-6 w-6" />,
      bgGradient: "from-purple-500 to-pink-600",
      tags: ["Culture", "Heritage", "Storytelling"],
      impact: "Cultural Preservation"
    },
    {
      id: "4",
      category: "initiative",
      title: "Smart City Ideas Lab",
      description: "Propose innovative solutions for urban challenges in Indian cities",
      participants: 6890,
      deadline: "Feb 28, 2025",
      status: "active",
      icon: <Lightbulb className="h-6 w-6" />,
      bgGradient: "from-orange-500 to-red-600",
      tags: ["Innovation", "Urban", "Technology"],
      impact: "City Implementation"
    },
    {
      id: "5",
      category: "discussion",
      title: "Healthcare for All Forum",
      description: "Discuss accessibility and quality improvements in public healthcare",
      participants: 11245,
      status: "trending",
      icon: <Heart className="h-6 w-6" />,
      bgGradient: "from-red-500 to-pink-600",
      tags: ["Health", "Public Policy", "Access"],
      impact: "Policy Recommendations"
    },
    {
      id: "6",
      category: "action",
      title: "Clean India Challenge",
      description: "Document and drive cleanliness initiatives in your neighborhood",
      participants: 23456,
      status: "closing-soon",
      location: "Community Level",
      icon: <Target className="h-6 w-6" />,
      bgGradient: "from-green-600 to-teal-600",
      tags: ["Cleanliness", "Community", "Action"],
      impact: "Swachh Bharat Mission"
    }
  ];

  const categories = [
    { id: "all", name: "All", icon: <Globe className="h-4 w-4" /> },
    { id: "discussion", name: "Discussions", icon: <MessageSquare className="h-4 w-4" /> },
    { id: "action", name: "Actions", icon: <Target className="h-4 w-4" /> },
    { id: "creative", name: "Creative", icon: <PenTool className="h-4 w-4" /> },
    { id: "initiative", name: "Initiatives", icon: <Lightbulb className="h-4 w-4" /> }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      "active": { color: "bg-green-100 text-green-800 border-green-200", label: "Active" },
      "trending": { color: "bg-orange-100 text-orange-800 border-orange-200", label: "🔥 Trending" },
      "closing-soon": { color: "bg-red-100 text-red-800 border-red-200", label: "⏰ Closing Soon" },
      "new": { color: "bg-blue-100 text-blue-800 border-blue-200", label: "✨ New" }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge className={cn("text-xs font-govt", config.color)}>
        {config.label}
      </Badge>
    );
  };

  const filteredOpportunities = selectedCategory === "all" 
    ? participationOpportunities 
    : participationOpportunities.filter(opp => opp.category === selectedCategory);

  return (
    <div className={className}>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-govt font-bold text-navy-govt dark:text-white mb-4">
          Shape India's Future
        </h2>
        <p className="text-lg text-muted-foreground font-govt max-w-3xl mx-auto">
          From policy discussions to community action - find meaningful ways to contribute to India's development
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

      {/* Participation Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredOpportunities.map((opportunity, index) => (
          <Card 
            key={opportunity.id}
            className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer border-0"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Gradient Background */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-90 group-hover:opacity-100 transition-opacity duration-300",
              opportunity.bgGradient
            )} />
            
            {/* Content */}
            <div className="relative z-10 text-white p-6 h-full flex flex-col">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    {opportunity.icon}
                  </div>
                  {getStatusBadge(opportunity.status)}
                </div>
                <CardTitle className="text-xl font-govt font-bold leading-tight">
                  {opportunity.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-govt mb-4 opacity-90 leading-relaxed">
                    {opportunity.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {opportunity.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex}
                        className="bg-white/20 text-white border-white/30 text-xs font-govt"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm font-govt">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{opportunity.participants.toLocaleString()} participating</span>
                    </div>
                    {opportunity.status === "trending" && (
                      <div className="flex items-center space-x-1 text-yellow-200">
                        <TrendingUp className="h-4 w-4" />
                        <span>Trending</span>
                      </div>
                    )}
                  </div>

                  {/* Deadline or Location */}
                  {(opportunity.deadline || opportunity.location) && (
                    <div className="flex items-center space-x-4 text-sm font-govt opacity-90">
                      {opportunity.deadline && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{opportunity.deadline}</span>
                        </div>
                      )}
                      {opportunity.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{opportunity.location}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Impact */}
                  <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-govt opacity-75 mb-1">Expected Impact</p>
                        <p className="text-sm font-govt font-semibold">{opportunity.impact}</p>
                      </div>
                      <Award className="h-5 w-5 opacity-60" />
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 font-govt backdrop-blur-sm group-hover:bg-white group-hover:text-gray-900 transition-all duration-300"
                    variant="outline"
                  >
                    <span>Join & Contribute</span>
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </CardContent>
            </div>

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-5" />
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-16">
        <div className="bg-gradient-to-r from-saffron/10 to-green-govt/10 dark:from-saffron/5 dark:to-green-govt/5 rounded-2xl p-8">
          <h3 className="text-2xl font-govt font-bold text-navy-govt dark:text-white mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="text-muted-foreground font-govt mb-6 max-w-2xl mx-auto">
            Every contribution matters in building a better India. Join thousands of citizens 
            actively participating in the nation's development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="govt-primary" size="lg" className="font-govt">
              <Users className="w-5 h-5 mr-2" />
              Join MyGov Community
            </Button>
            <Button variant="govt-outline" size="lg" className="font-govt">
              <Lightbulb className="w-5 h-5 mr-2" />
              Suggest New Initiative
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};