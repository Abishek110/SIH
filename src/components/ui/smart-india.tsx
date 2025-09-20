import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Code, Lightbulb, Trophy, Users, MapPin, Calendar,
  Target, Award, Zap, TrendingUp, ArrowRight, ExternalLink
} from "lucide-react";

interface SmartIndiaInitiative {
  id: string;
  title: string;
  description: string;
  category: "hackathon" | "startup" | "innovation" | "city";
  participants: number;
  status: "active" | "completed" | "upcoming";
  prize?: string;
  deadline?: string;
  location?: string;
  icon: React.ReactNode;
  bgGradient: string;
}

interface SmartIndiaProps {
  className?: string;
}

export const SmartIndia = ({ className }: SmartIndiaProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  const initiatives: SmartIndiaInitiative[] = [
    {
      id: "1",
      title: "Smart India Hackathon 2024",
      description: "Nation's biggest hackathon for innovative solutions to pressing problems",
      category: "hackathon",
      participants: 15000,
      status: "active",
      prize: "₹1 Lakh",
      deadline: "Jan 15, 2025",
      icon: <Code className="h-6 w-6" />,
      bgGradient: "from-blue-500 to-cyan-600"
    },
    {
      id: "2", 
      title: "Startup India Showcase",
      description: "Platform for startups to showcase innovations and get funding",
      category: "startup",
      participants: 8500,
      status: "active",
      prize: "₹10 Lakh",
      location: "Pan India",
      icon: <Lightbulb className="h-6 w-6" />,
      bgGradient: "from-purple-500 to-pink-600"
    },
    {
      id: "3",
      title: "Smart Cities Mission",
      description: "Digital transformation initiatives across 100 smart cities",
      category: "city",
      participants: 100,
      status: "active",
      location: "100 Cities",
      icon: <MapPin className="h-6 w-6" />,
      bgGradient: "from-green-500 to-emerald-600"
    },
    {
      id: "4",
      title: "AI Innovation Challenge",
      description: "Developing AI solutions for governance and citizen services",
      category: "innovation",
      participants: 5200,
      status: "upcoming",
      prize: "₹5 Lakh",
      deadline: "Feb 28, 2025",
      icon: <Trophy className="h-6 w-6" />,
      bgGradient: "from-orange-500 to-red-600"
    }
  ];

  const categories = [
    { id: "all", name: "All", icon: <Target className="h-4 w-4" /> },
    { id: "hackathon", name: "Hackathons", icon: <Code className="h-4 w-4" /> },
    { id: "startup", name: "Startups", icon: <Lightbulb className="h-4 w-4" /> },
    { id: "innovation", name: "Innovation", icon: <Trophy className="h-4 w-4" /> },
    { id: "city", name: "Smart Cities", icon: <MapPin className="h-4 w-4" /> }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      "active": { color: "bg-green-100 text-green-800 border-green-200", label: "🟢 Active" },
      "completed": { color: "bg-blue-100 text-blue-800 border-blue-200", label: "✅ Completed" },
      "upcoming": { color: "bg-orange-100 text-orange-800 border-orange-200", label: "🔜 Upcoming" }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge className={cn("text-xs font-govt", config.color)}>
        {config.label}
      </Badge>
    );
  };

  const filteredInitiatives = selectedCategory === "all" 
    ? initiatives 
    : initiatives.filter(init => init.category === selectedCategory);

  return (
    <div className={className}>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-govt font-bold text-navy-govt dark:text-white mb-4">
          Smart India Initiatives
        </h2>
        <p className="text-lg text-muted-foreground font-govt max-w-3xl mx-auto">
          Join India's innovation ecosystem through hackathons, startups, and smart city projects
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

      {/* Initiatives Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredInitiatives.map((initiative, index) => (
          <Card 
            key={initiative.id}
            className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer border-0"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Gradient Background */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-90 group-hover:opacity-100 transition-opacity duration-300",
              initiative.bgGradient
            )} />
            
            {/* Content */}
            <div className="relative z-10 text-white p-6 h-full flex flex-col">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    {initiative.icon}
                  </div>
                  {getStatusBadge(initiative.status)}
                </div>
                <CardTitle className="text-lg font-govt font-bold leading-tight">
                  {initiative.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-govt mb-4 opacity-90 leading-relaxed">
                    {initiative.description}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm font-govt">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{initiative.participants.toLocaleString()}</span>
                    </div>
                    {initiative.status === "active" && (
                      <div className="flex items-center space-x-1 text-green-200">
                        <TrendingUp className="h-4 w-4" />
                        <span>Live</span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  {(initiative.deadline || initiative.location || initiative.prize) && (
                    <div className="space-y-2 text-sm font-govt opacity-90">
                      {initiative.deadline && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{initiative.deadline}</span>
                        </div>
                      )}
                      {initiative.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{initiative.location}</span>
                        </div>
                      )}
                      {initiative.prize && (
                        <div className="flex items-center space-x-1">
                          <Award className="h-4 w-4" />
                          <span>Prize: {initiative.prize}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Action Button */}
                  <Button 
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 font-govt backdrop-blur-sm group-hover:bg-white group-hover:text-gray-900 transition-all duration-300"
                    variant="outline"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-16">
        <div className="bg-gradient-to-r from-saffron/10 to-green-govt/10 dark:from-saffron/5 dark:to-green-govt/5 rounded-2xl p-8">
          <h3 className="text-2xl font-govt font-bold text-navy-govt dark:text-white mb-4">
            Ready to Innovate for India?
          </h3>
          <p className="text-muted-foreground font-govt mb-6 max-w-2xl mx-auto">
            Join thousands of innovators, developers, and entrepreneurs building solutions for India's future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="govt-primary" size="lg" className="font-govt">
              <Code className="w-5 h-5 mr-2" />
              Join Smart India Hackathon
            </Button>
            <Button variant="govt-outline" size="lg" className="font-govt">
              <Lightbulb className="w-5 h-5 mr-2" />
              Submit Your Innovation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};