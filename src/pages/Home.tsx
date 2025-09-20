import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LiveFlag } from "@/components/ui/live-flag";
import { NewsTicker } from "@/components/ui/news-ticker";
import { SmartIndia } from "@/components/ui/smart-india";
import { LiveDataFeeds } from "@/components/ui/live-data-feeds";
import { AIChatbot } from "@/components/ui/ai-chatbot";
import { LatestNews } from "@/components/ui/latest-news";
import { RealTimeMetrics } from "@/components/ui/real-time-metrics";
import { GovernmentMetrics } from "@/components/ui/government-metrics";
import { useLanguage } from "@/components/ui/language-selector";
import { OpeningAnimation } from "@/components/ui/opening-animation";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Link } from "react-router-dom";
import { 
  Shield, Users, FileText, BarChart3, Play,
  Megaphone, AlertTriangle, CheckCircle, Clock, Award, Zap, Globe, ArrowRight, Newspaper
} from "lucide-react";
import heroImage from "@/assets/hero-govt.jpg";

export const Home = () => {
  const [showOpening, setShowOpening] = useState(true);
  const { t, language } = useLanguage();
  
  // Debug log to see if language is changing
  console.log('Current language:', language);

  const handleOpeningComplete = () => {
    setShowOpening(false);
  };

  if (showOpening) {
    return <OpeningAnimation onComplete={handleOpeningComplete} />;
  }


  const featuredPrograms = [
    {
      title: "Digital India",
      description: "Transforming India into a digitally empowered society",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop&crop=center",
      link: "#digital-india",
      stats: "82.5 Cr+ Digital Users"
    },
    {
      title: "Skill India",
      description: "Empowering youth with industry-relevant skills",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=200&fit=crop&crop=center",
      link: "#skill-india",
      stats: "1.5 Cr+ Youth Trained"
    },
    {
      title: "Make in India",
      description: "Boosting manufacturing and creating jobs",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=200&fit=crop&crop=center",
      link: "#make-in-india",
      stats: "23.4% Growth Rate"
    },
    {
      title: "Ayushman Bharat",
      description: "Ensuring healthcare for all Indians",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop&crop=center",
      link: "#ayushman-bharat",
      stats: "50 Cr+ Beneficiaries"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative">
      {/* Enhanced Animated Background */}
      <AnimatedBackground intensity="medium" />
      
      <Header />
      
      {/* News Ticker */}
      <NewsTicker />
      
      {/* Hero Section with Live Flag Background */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Red Fort Background for entire section */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200&h=800&fit=crop&crop=center" 
            alt="Red Fort Delhi" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/85 via-white/75 to-white/65 dark:from-gray-900/85 dark:via-gray-900/75 dark:to-gray-900/65"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <LiveFlag className="w-8 h-8" />
                  <span className="text-sm font-govt font-semibold text-saffron uppercase tracking-wide">
                    Government of India
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-govt font-bold text-navy-govt dark:text-white leading-tight">
                  Your Voice,<br />
                  <span className="text-saffron">India's Future</span>
                </h1>
                
                <p className="text-xl text-muted-foreground font-govt leading-relaxed max-w-lg">
                  Join millions of citizens in shaping policies, contributing ideas, and building 
                  a digitally empowered India through participatory governance.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="govt-primary" size="lg" className="font-govt group" asChild>
                  <Link to="/citizen-login">
                    <Users className="w-5 h-5 mr-2" />
                    Start Contributing
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  variant="govt-outline" 
                  size="lg" 
                  className="font-govt group"
                  onClick={() => {
                    const section = document.getElementById('latest-news');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      alert('Latest news section not found');
                    }
                  }}
                >
                  <Newspaper className="w-5 h-5 mr-2" />
                  Latest Updates
                </Button>
              </div>

              {/* Government Metrics Dashboard */}
              <div className="pt-8 border-t border-border/50">
                <GovernmentMetrics />
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="relative z-10">
                <Card className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-saffron/20 shadow-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-2 gap-4 p-6">
                      {/* Government Programs */}
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <img 
                            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop&crop=center" 
                            alt="Digital India"
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-govt font-semibold text-foreground">Digital India</h4>
                            <p className="text-xs text-muted-foreground font-govt">82.5 Cr+ Users</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <img 
                            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=40&h=40&fit=crop&crop=center" 
                            alt="Skill India"
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-govt font-semibold text-foreground">Skill India</h4>
                            <p className="text-xs text-muted-foreground font-govt">1.5 Cr+ Trained</p>
                          </div>
                        </div>
                      </div>

                      {/* Recent Achievements */}
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <img 
                            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=40&h=40&fit=crop&crop=center" 
                            alt="Make in India"
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-govt font-semibold text-foreground">Make in India</h4>
                            <p className="text-xs text-muted-foreground font-govt">23.4% Growth</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <img 
                            src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=40&h=40&fit=crop&crop=center" 
                            alt="Ayushman Bharat"
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-govt font-semibold text-foreground">Ayushman Bharat</h4>
                            <p className="text-xs text-muted-foreground font-govt">50 Cr+ Covered</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Bottom Banner */}
                    <div className="bg-gradient-to-r from-saffron/10 to-green-govt/10 p-4 text-center">
                      <h3 className="text-sm font-govt font-semibold text-foreground mb-1">
                        Building Digital India Together
                      </h3>
                      <p className="text-xs text-muted-foreground font-govt">
                        Join millions in participatory governance
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Background Decorations */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-saffron/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-govt/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section id="latest-news" className="py-20 bg-muted/30 dark:bg-gray-800/30">
        <div className="container mx-auto px-4">
          <LatestNews />
        </div>
      </section>

      {/* Real-Time Metrics */}
      <section className="py-16 bg-muted/30 dark:bg-gray-800/30">
        <div className="container mx-auto px-4">
          <RealTimeMetrics />
        </div>
      </section>

      {/* Smart India Initiatives - Replacement for Creative Participation */}
      <section id="activities" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SmartIndia />
        </div>
      </section>

      {/* Featured Government Programs */}
      <section className="py-16 bg-muted/30 dark:bg-gray-800/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-govt font-bold text-navy-govt dark:text-white mb-4">
              Featured Government Initiatives
            </h2>
            <p className="text-lg text-muted-foreground font-govt max-w-3xl mx-auto">
              Discover flagship programs transforming India's future
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPrograms.map((program, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 border-0 bg-white dark:bg-gray-900">
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="text-xs font-govt font-semibold bg-saffron/90 px-2 py-1 rounded">
                      {program.stats}
                    </div>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-govt text-navy-govt dark:text-white group-hover:text-saffron transition-colors">
                    {program.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-govt text-sm mb-4">
                    {program.description}
                  </CardDescription>
                  <Button 
                    variant="govt-outline" 
                    size="sm" 
                    className="w-full font-govt group"
                    onClick={() => {
                      // Add smooth scroll to section or redirect functionality
                      const section = document.getElementById('digital-india');
                      if (section) {
                        section.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        // Create placeholder sections or redirect to actual pages
                        alert(`Redirecting to ${program.title} page`);
                      }
                    }}
                  >
                    Explore Program
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-saffron/10 to-green-govt/10 dark:from-saffron/5 dark:to-green-govt/5">
        <div className="container mx-auto px-4 text-center">
          <LiveFlag className="mb-8 mx-auto max-w-md animate-pulse-glow" />
          <h2 className="text-4xl font-govt font-bold text-navy-govt dark:text-white mb-6">
            Ready to Shape India's Future?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto font-govt">
            Your voice matters. Join millions of fellow Indians in participatory governance 
            and help build the India of tomorrow.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="govt-primary" size="hero" className="font-govt animate-pulse-glow" asChild>
              <Link to="/citizen-login">
                <Users className="w-6 h-6 mr-2" />
                Start Your Journey
              </Link>
            </Button>
            <Button 
              variant="govt-secondary" 
              size="hero" 
              className="font-govt"
              onClick={() => {
                const section = document.getElementById('activities');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth' });
                } else {
                  alert('Activities section not found');
                }
              }}
            >
              <Megaphone className="w-6 h-6 mr-2" />
              Explore Activities
            </Button>
          </div>
        </div>
      </section>

      {/* AI Chatbot */}
      <AIChatbot />
      
      <Footer />
    </div>
  );
};