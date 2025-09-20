import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LiveFlag } from "@/components/ui/live-flag";
import { Link } from "react-router-dom";
import { Users, Mail, Lock, Eye, EyeOff, ArrowLeft, Smartphone, UserCheck } from "lucide-react";
import ashokaEmblem from "@/assets/ashoka-emblem.png";

export const CitizenLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      <LiveFlag variant="background" />
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto">
            {/* Back Navigation */}
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center text-primary hover:text-secondary transition-colors mb-6 font-govt govt-interactive">
                <ArrowLeft className="w-4 h-4 mr-2" />
                होम पर वापस जाएं | Back to Home
              </Link>
            </div>

            {/* Header Section */}
            <div className="text-center mb-8 animate-slide-up">
              <div className="bg-white rounded-full p-4 w-20 h-20 mx-auto mb-6 shadow-govt govt-interactive">
                <img 
                  src={ashokaEmblem} 
                  alt="Government Emblem" 
                  className="h-12 w-12 object-contain"
                />
              </div>
              <h1 className="text-3xl font-govt font-bold text-navy-govt mb-3 govt-heading">
                नागरिक पोर्टल | Citizen Portal
              </h1>
              <p className="text-muted-foreground font-govt govt-text">
                {isLogin 
                  ? "साइन इन करें और नागरिक मुद्दों की रिपोर्ट करें तथा ट्रैक करें"
                  : "अपना खाता बनाएं और शुरुआत करें"
                }
              </p>
              <p className="text-sm text-muted-foreground font-govt mt-1">
                {isLogin 
                  ? "Sign in to report and track civic issues"
                  : "Create your account to get started"
                }
              </p>
            </div>

            {/* Login/Signup Form */}
            <Card className="shadow-govt govt-card animate-bounce-in">
              <CardHeader className="text-center pb-6">
                <LiveFlag className="mb-4" />
                <CardTitle className="font-govt text-navy-govt govt-heading">
                  {isLogin ? "साइन इन करें | Sign In" : "खाता बनाएं | Create Account"}
                </CardTitle>
                <CardDescription className="font-govt govt-text">
                  {isLogin 
                    ? "अपनी डैशबोर्ड तक पहुंचने के लिए अपनी क्रेडेंशियल दर्ज करें"
                    : "हजारों सक्रिय नागरिकों में शामिल हों जो बदलाव ला रहे हैं"
                  }
                </CardDescription>
                <p className="text-xs text-muted-foreground font-govt mt-1">
                  {isLogin 
                    ? "Enter your credentials to access your dashboard"
                    : "Join thousands of active citizens making a difference"
                  }
                </p>
              </CardHeader>
              
              <CardContent className="space-y-5">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-govt font-medium">
                      पूरा नाम | Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input 
                      id="name" 
                      type="text" 
                      placeholder="अपना पूरा नाम दर्ज करें | Enter your full name"
                      className="h-12 font-govt govt-interactive"
                    />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-govt font-medium">
                    ईमेल पता | Email Address <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="आपका ईमेल | your.email@example.com"
                      className="pl-11 h-12 font-govt govt-interactive"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="font-govt font-medium">
                    पासवर्ड | Password <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="password" 
                      type={showPassword ? "text" : "password"}
                      placeholder="अपना पासवर्ड दर्ज करें | Enter your password"
                      className="pl-11 pr-11 h-12 font-govt govt-interactive"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 govt-interactive"
                    >
                      {showPassword ? 
                        <EyeOff className="h-5 w-5 text-muted-foreground" /> : 
                        <Eye className="h-5 w-5 text-muted-foreground" />
                      }
                    </button>
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-govt font-medium">
                      मोबाइल नंबर | Mobile Number <span className="text-destructive">*</span>
                    </Label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+91 XXXXX XXXXX"
                        className="pl-11 h-12 font-govt govt-interactive"
                      />
                    </div>
                  </div>
                )}
                
                {isLogin && (
                  <div className="text-right">
                    <button className="text-sm text-secondary hover:text-secondary-hover transition-colors font-govt govt-interactive">
                      पासवर्ड भूल गए? | Forgot Password?
                    </button>
                  </div>
                )}
                
                <Button className="w-full h-12 animate-pulse-glow font-govt" variant="govt-primary" size="lg">
                  <UserCheck className="w-5 h-5 mr-2" />
                  {isLogin ? "साइन इन करें | Sign In" : "खाता बनाएं | Create Account"}
                </Button>
                
                <div className="text-center pt-4 space-y-3">
                  <p className="text-sm text-muted-foreground font-govt">
                    {isLogin ? "खाता नहीं है? | Don't have an account? " : "पहले से खाता है? | Already have an account? "}
                    <button 
                      onClick={() => setIsLogin(!isLogin)}
                      className="text-secondary hover:text-secondary-hover font-medium govt-interactive"
                    >
                      {isLogin ? "यहां साइन अप करें | Sign up here" : "यहां साइन इन करें | Sign in here"}
                    </button>
                  </p>
                  
                  <div className="bg-accent/30 rounded-lg p-4 text-center">
                    <p className="text-xs text-muted-foreground font-govt">
                      🔐 आपकी व्यक्तिगत जानकारी पूरी तरह सुरक्षित है | Your personal information is completely secure
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Footer Links */}
            <div className="text-center mt-8 space-y-2">
              <p className="text-sm text-muted-foreground font-govt">
                साइन इन करके, आप हमारी{" "}
                <Link to="/terms" className="text-secondary hover:underline govt-interactive">सेवा शर्तों</Link>
                {" "}और{" "}
                <Link to="/privacy" className="text-secondary hover:underline govt-interactive">गोपनीयता नीति</Link>
                {" "}से सहमत हैं
              </p>
              <p className="text-xs text-muted-foreground font-govt">
                By signing in, you agree to our{" "}
                <Link to="/terms" className="text-secondary hover:underline govt-interactive">Terms of Service</Link>
                {" "}and{" "}
                <Link to="/privacy" className="text-secondary hover:underline govt-interactive">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};