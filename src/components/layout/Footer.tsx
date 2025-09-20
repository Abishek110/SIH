import React from "react";
import { LiveFlag } from "@/components/ui/live-flag";
import { Shield, Mail, Phone, Globe, MapPin, Award } from "lucide-react";
import ashokaEmblem from "@/assets/ashoka-emblem.png";

export const Footer = () => {
  return (
    <footer className="bg-navy-govt text-white">
      <LiveFlag variant="header" className="h-1" />
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Government Branding */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src={ashokaEmblem} 
                alt="Government of India Emblem" 
                className="h-12 w-12 object-contain"
              />
              <div>
                <h3 className="text-lg font-govt font-bold">CivicConnect</h3>
                <p className="text-sm opacity-80 font-govt">नागरिक शिकायत निवारण प्रणाली</p>
                <p className="text-xs opacity-60 font-govt">Government of India Initiative</p>
              </div>
            </div>
            <p className="text-sm opacity-90 font-govt govt-text">
              Empowering citizens to report civic issues and participate in community development 
              through digital governance and transparent administration.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-govt font-semibold mb-4 text-saffron govt-heading">
              Quick Links | त्वरित लिंक
            </h4>
            <ul className="space-y-2 text-sm opacity-90 font-govt">
              <li><a href="/report" className="hover:text-saffron transition-colors govt-interactive">शिकायत दर्ज करें | Report Issue</a></li>
              <li><a href="/track" className="hover:text-saffron transition-colors govt-interactive">ट्रैक करें | Track Complaints</a></li>
              <li><a href="/crowdfunding" className="hover:text-saffron transition-colors govt-interactive">क्राउडफंडिंग | Crowdfunding</a></li>
              <li><a href="/analytics" className="hover:text-saffron transition-colors govt-interactive">एनालिटिक्स | Analytics</a></li>
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h4 className="font-govt font-semibold mb-4 text-saffron govt-heading">
              Support | सहायता
            </h4>
            <ul className="space-y-2 text-sm opacity-90 font-govt">
              <li><a href="/help" className="hover:text-saffron transition-colors govt-interactive">Help Center | सहायता केंद्र</a></li>
              <li><a href="/guidelines" className="hover:text-saffron transition-colors govt-interactive">Guidelines | दिशा निर्देश</a></li>
              <li><a href="/faq" className="hover:text-saffron transition-colors govt-interactive">FAQ | प्रश्न उत्तर</a></li>
              <li><a href="/contact" className="hover:text-saffron transition-colors govt-interactive">Contact Us | संपर्क करें</a></li>
            </ul>
          </div>
          
          {/* Contact Information */}
          <div>
            <h4 className="font-govt font-semibold mb-4 text-saffron govt-heading">
              Contact | संपर्क
            </h4>
            <div className="space-y-3 text-sm opacity-90 font-govt">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-saffron" />
                <span>Toll Free: 1800-XXX-CIVIC (24847)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-saffron" />
                <span>support@civicconnect.gov.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-saffron" />
                <span>www.civicconnect.gov.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-saffron" />
                <span>New Delhi, India - 110001</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-8 pt-8">
          <LiveFlag className="h-2 mb-6" />
          
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm opacity-80 font-govt">
              <p>&copy; 2024 Government of India. All rights reserved.</p>
              <p className="text-xs mt-1">भारत सरकार | Developed under Digital India Initiative</p>
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm font-govt">
              <a href="/privacy" className="hover:text-saffron transition-colors govt-interactive">Privacy Policy | गोपनीयता नीति</a>
              <a href="/terms" className="hover:text-saffron transition-colors govt-interactive">Terms of Service | सेवा शर्तें</a>
              <a href="/accessibility" className="hover:text-saffron transition-colors govt-interactive">Accessibility | पहुंच</a>
            </div>
            
            <div className="flex items-center space-x-2 text-sm font-govt">
              <Award className="h-4 w-4 text-saffron" />
              <span className="opacity-80">Digital India Initiative</span>
            </div>
          </div>
        </div>
      </div>
      
      <LiveFlag variant="header" className="h-1" />
    </footer>
  );
};