import React, { createContext, useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Language types
export type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// Translations
const translations = {
  en: {
    welcome: "Civic Connect",
    citizenPortal: "Citizen Portal",
    adminPortal: "Admin Portal",
    reportIssue: "Report Issue",
    trackComplaints: "Track Complaints",
    viewAnalytics: "View Analytics",
    login: "Login",
    register: "Register",
    dashboard: "Dashboard",
    notifications: "Notifications",
    profile: "Profile",
    logout: "Logout",
    english: "English",
    hindi: "हिंदी",
    home: "Home",
    about: "About",
    tagline: "Government of India Portal",
    howItWorks: "How CivicConnect Works",
    reportFirst: "Explore Citizen Services",
    liveStats: "Live Statistics",
    recentIssues: "Recent Updates",
    readyToMakeDifference: "Building Better Communities Together",
    // Hero section
    heroSubtitle: "Government Services and Information Portal",
    heroDescription: "Citizen-centric services, schemes, tenders and updates",
    heroText:
      "Access government services, welfare schemes, tenders, and official updates from one trusted portal.",
    adminDashboard: "Admin Dashboard",
    // Generic Features
    servicesTitle: "Citizen Services",
    servicesDesc: "Apply for certificates, licenses, and access essential services online",
    schemesTitle: "Welfare Schemes",
    schemesDesc: "Discover and apply for central and state government schemes",
    documentsTitle: "Documents",
    documentsDesc: "Download acts, circulars, forms, and important documents",
    tendersTitle: "Tenders",
    tendersDesc: "View and participate in government tenders and procurements",
    // Stats (generic)
    issuesReported: "Departments",
    issuesResolved: "Services",
    activeCitizens: "Active Users",
    avgResponseTime: "24x7 Helpline",
    // Section descriptions
    featuresDesc:
      "A unified portal connecting citizens with transparent, efficient and accessible public services.",
    recentIssuesDesc: "Official updates and notices",
    ctaDescription:
      "Use digital governance to access services and information quickly and securely.",
    learnMore: "Learn More",
  },
  hi: {
    welcome: "सिविक कनेक्ट",
    citizenPortal: "नागरिक पोर्टल",
    adminPortal: "प्रशासन पोर्टल",
    reportIssue: "समस्या दर्ज करें",
    trackComplaints: "शिकायत ट्रैक करें",
    viewAnalytics: "विश्लेषण देखें",
    login: "लॉग इन",
    register: "पंजीकरण",
    dashboard: "डैशबोर्ड",
    notifications: "सूचनाएं",
    profile: "प्रोफ़ाइल",
    logout: "लॉग आउट",
    english: "English",
    hindi: "हिंदी",
    home: "होम",
    about: "हमारे बारे में",
    tagline: "भारत सरकार पोर्टल",
    howItWorks: "कैसे काम करता है",
    reportFirst: "नागरिक सेवाएं देखें",
    liveStats: "त्वरित आँकड़े",
    recentIssues: "नवीनतम अपडेट",
    readyToMakeDifference: "बेहतर समाज के लिए साथ आएं",
    // Hero section
    heroSubtitle: "सरकारी सेवाओं और जानकारी का पोर्टल",
    heroDescription: "नागरिक सेवाएं, योजनाएँ, निविदाएँ और नवीनतम अपडेट",
    heroText:
      "एक विश्वसनीय पोर्टल से सरकारी सेवाओं, कल्याणकारी योजनाओं, निविदाओं और आधिकारिक अपडेट तक पहुँचें।",
    adminDashboard: "प्रशासन डैशबोर्ड",
    // Generic Features
    servicesTitle: "नागरिक सेवाएं",
    servicesDesc:
      "प्रमाण पत्र, लाइसेंस के लिए आवेदन करें और आवश्यक सेवाएँ ऑनलाइन प्राप्त करें",
    schemesTitle: "कल्याणकारी योजनाएँ",
    schemesDesc: "केंद्र और राज्य सरकार की योजनाएँ जानें और आवेदन करें",
    documentsTitle: "दस्तावेज़",
    documentsDesc: "अधिनियम, परिपत्र, फॉर्म और महत्वपूर्ण दस्तावेज़ डाउनलोड करें",
    tendersTitle: "निविदाएँ",
    tendersDesc: "सरकारी निविदाएँ और खरीद में भाग लें",
    // Stats (generic)
    issuesReported: "विभाग",
    issuesResolved: "सेवाएँ",
    activeCitizens: "सक्रिय उपयोगकर्ता",
    avgResponseTime: "24x7 हेल्पलाइन",
    // Section descriptions
    featuresDesc:
      "एकीकृत पोर्टल जो पारदर्शी, प्रभावी और सुलभ सार्वजनिक सेवाओं से नागरिकों को जोड़ता है।",
    recentIssuesDesc: "आधिकारिक अपडेट और सूचनाएँ",
    ctaDescription:
      "डिजिटल गवर्नेंस का उपयोग कर सेवाओं और जानकारी तक तेज़ और सुरक्षित पहुँच प्राप्त करें।",
    learnMore: "और जानें",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("app_lang") as Language | null) : null;
    return saved || "en";
  });

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem("app_lang", lang);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleLanguageChange, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const LanguageSelector = ({ className }: { className?: string }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        variant={language === "en" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("en")}
        className="text-xs font-medium transition-all duration-300 hover:scale-105"
      >
        {t("english")}
      </Button>
      <div className="w-px h-4 bg-border" />
      <Button
        variant={language === "hi" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("hi")}
        className="text-xs font-medium transition-all duration-300 hover:scale-105"
      >
        {t("hindi")}
      </Button>
    </div>
  );
};
