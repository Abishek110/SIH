import React from "react";
import { Button } from "@/components/ui/button";
import { LiveFlag } from "@/components/ui/live-flag";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Link } from "react-router-dom";
import { Shield, Users, Menu } from "lucide-react";
import ashokaEmblem from "@/assets/ashoka-emblem.png";
import { LanguageSelector, useLanguage } from "@/components/ui/language-selector";

export const Header = () => {
  const { t } = useLanguage();
  return (
    <header className="relative bg-white dark:bg-gray-900 border-b-2 border-gray-100 dark:border-gray-800 shadow-sm sticky top-0 z-50">
      {/* Top Language Bar */}
      <div className="bg-navy-govt text-white py-1">
        <div className="container mx-auto px-4 flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className="font-govt font-semibold">भारत सरकार | GOVERNMENT OF INDIA</span>
          </div>
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Government Strip */}
      <div className="bg-saffron text-white py-1">
        <div className="container mx-auto px-4 flex items-center justify-center text-sm">
          <div className="flex items-center space-x-2">
            <img src={ashokaEmblem} alt="Government of India" className="h-4 w-4" />
            <span className="font-govt font-semibold">MyGov - Empowering Citizens</span>
          </div>
        </div>
      </div>

      <LiveFlag variant="header" className="h-1" />
      
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Government Branding */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <img 
                src={ashokaEmblem} 
                alt="Government of India Emblem" 
                className="h-12 w-12 object-contain animate-pulse-glow"
              />
              <div className="hidden md:block">
                <h1 className="text-xl font-govt font-bold text-navy-govt dark:text-white govt-heading">
                  MyGov India
                </h1>
                <p className="text-xs text-muted-foreground font-govt">
                  {t("tagline")}
                </p>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-foreground hover:text-saffron transition-colors font-govt font-medium govt-interactive"
            >
              {t("home")}
            </Link>
            <button 
              onClick={() => {
                const section = document.getElementById('activities');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth' });
                } else {
                  alert('Activities section not found');
                }
              }}
              className="text-foreground hover:text-saffron transition-colors font-govt font-medium govt-interactive"
            >
              Activities
            </button>
            <button 
              onClick={() => {
                alert('Microsites page - redirecting to external microsites portal');
                // This would typically redirect to an external microsites portal
              }}
              className="text-foreground hover:text-saffron transition-colors font-govt font-medium govt-interactive"
            >
              Microsites
            </button>
            <button 
              onClick={() => {
                alert('Help/Feedback page - redirecting to support portal');
                // This would typically redirect to a help/feedback portal
              }}
              className="text-foreground hover:text-saffron transition-colors font-govt font-medium govt-interactive"
            >
              Help/Feedback
            </button>
          </nav>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="font-govt govt-interactive" asChild>
              <Link to="/citizen-login">
                <Users className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">{t("citizenPortal")}</span>
                <span className="sm:hidden">{t("login")}</span>
              </Link>
            </Button>
            <Button variant="govt-primary" size="sm" className="font-govt" asChild>
              <Link to="/admin-login">
                <Shield className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">{t("adminPortal")}</span>
                <span className="sm:hidden">Admin</span>
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Bottom accent */}
      <LiveFlag variant="strip" className="h-1" />
    </header>
  );
};