import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { 
  MessageCircle, Send, X, Bot, User, 
  Minimize2, Maximize2, HelpCircle 
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface AIChatbotProps {
  className?: string;
}

export const AIChatbot = ({ className }: AIChatbotProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "नमस्ते! I'm your AI assistant for MyGov India. How can I help you with government services, schemes, or digital services today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Government services responses
    if (lowerMessage.includes('passport') || lowerMessage.includes('पासपोर्ट')) {
      return "For passport services: Visit passportindia.gov.in or your nearest Passport Seva Kendra. Required documents include identity proof, address proof, and birth certificate. Processing time is usually 10-15 days for normal service.";
    }
    
    if (lowerMessage.includes('aadhaar') || lowerMessage.includes('आधार')) {
      return "For Aadhaar services: Visit uidai.gov.in or authorized centers. You can update demographics, download e-Aadhaar, check status, or register for new Aadhaar. Mobile number update costs ₹50.";
    }
    
    if (lowerMessage.includes('pan') || lowerMessage.includes('पैन')) {
      return "For PAN card: Visit incometax.gov.in or authorized centers. Application fee is ₹110 (Indian address) or ₹1020 (foreign address). Processing takes 7-10 working days.";
    }
    
    if (lowerMessage.includes('driving license') || lowerMessage.includes('licence') || lowerMessage.includes('ड्राइविंग')) {
      return "For Driving License: Visit parivahan.gov.in or RTO office. Need learner's license first, then driving test. Required: age proof, address proof, medical certificate.";
    }
    
    if (lowerMessage.includes('voter') || lowerMessage.includes('election') || lowerMessage.includes('वोटर')) {
      return "For Voter ID: Visit nvsp.in (National Voters' Service Portal). You can register, check status, download e-EPIC, or make corrections. Registration is free and mandatory for citizens 18+.";
    }
    
    if (lowerMessage.includes('job') || lowerMessage.includes('employment') || lowerMessage.includes('naukri') || lowerMessage.includes('नौकरी')) {
      return "Government job opportunities: Check ncs.gov.in, ssc.nic.in, upsc.gov.in, and individual ministry websites. Also explore Skill India (skillindia.gov.in) for training programs.";
    }
    
    if (lowerMessage.includes('scheme') || lowerMessage.includes('yojana') || lowerMessage.includes('योजना')) {
      return "Popular schemes: PM-KISAN (farmers), Ayushman Bharat (health), Jan Dhan (banking), Mudra (loans), Swachh Bharat (sanitation). Visit india.gov.in for complete list.";
    }
    
    if (lowerMessage.includes('complaint') || lowerMessage.includes('grievance') || lowerMessage.includes('शिकायत')) {
      return "File complaints at: pgportal.gov.in (Central), CM Helplines (State), or concerned ministry websites. You'll get a registration number to track your complaint status.";
    }
    
    if (lowerMessage.includes('tax') || lowerMessage.includes('income tax') || lowerMessage.includes('कर')) {
      return "Income Tax: Visit incometax.gov.in for e-filing, PAN services, TDS certificates. ITR filing deadline is July 31. Use official e-filing portal or authorized centers.";
    }
    
    if (lowerMessage.includes('digital india') || lowerMessage.includes('डिजिटल इंडिया')) {
      return "Digital India initiatives: Aadhaar, UPI, DigiLocker, e-governance, JAM trinity. Visit digitalindia.gov.in for latest updates and services.";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('नमस्ते')) {
      return "Hello! I'm here to help you with Indian government services. You can ask about Aadhaar, PAN, passport, driving license, voter ID, government schemes, or any other digital services.";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('मदद')) {
      return "I can help you with:\n• Government documents (Aadhaar, PAN, Passport)\n• Licenses (Driving, Business)\n• Government schemes and benefits\n• Tax filing and services\n• Grievance redressal\n• Digital India services\n\nJust ask me anything!";
    }
    
    // Default response
    return "I understand you're asking about government services. For specific information, please visit the official government portal at india.gov.in or contact the relevant ministry. You can also call the citizen helpline at 1800-11-1800 for assistance.";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputValue),
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!isOpen) {
    return (
      <div className={cn("fixed bottom-6 right-6 z-50", className)}>
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="rounded-full h-14 w-14 bg-gradient-to-r from-saffron to-orange-600 hover:from-saffron/90 hover:to-orange-600/90 shadow-xl animate-pulse-glow"
        >
          <MessageCircle className="h-6 w-6 text-white" />
        </Button>
        <div className="absolute -top-2 -left-2 h-4 w-4 bg-green-500 rounded-full animate-ping"></div>
      </div>
    );
  }

  return (
    <div className={cn("fixed bottom-6 right-6 z-50", className)}>
      <Card className={cn(
        "w-80 md:w-96 shadow-2xl border-saffron/20 bg-white dark:bg-gray-900",
        isMinimized ? "h-14" : "h-96"
      )}>
        <CardHeader className="flex flex-row items-center justify-between p-3 bg-gradient-to-r from-saffron to-orange-600 text-white">
          <div className="flex items-center space-x-2">
            <Bot className="h-5 w-5" />
            <CardTitle className="text-sm font-govt">
              MyGov AI Assistant
            </CardTitle>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 text-white hover:bg-white/20"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 text-white hover:bg-white/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-80">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex",
                      message.isBot ? "justify-start" : "justify-end"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[80%] rounded-2xl px-3 py-2 text-sm font-govt",
                        message.isBot
                          ? "bg-muted text-foreground"
                          : "bg-saffron text-white"
                      )}
                    >
                      <div className="flex items-start space-x-2">
                        {message.isBot && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                        {!message.isBot && <User className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                        <div>
                          <p className="whitespace-pre-wrap">{message.text}</p>
                          <p className={cn(
                            "text-xs mt-1 opacity-70",
                            message.isBot ? "text-muted-foreground" : "text-white/70"
                          )}>
                            {formatTime(message.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-2xl px-3 py-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Bot className="h-4 w-4" />
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </ScrollArea>

            <div className="p-3 border-t border-border">
              <div className="flex space-x-2">
                <Input
                  placeholder="Ask about government services..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 font-govt text-sm"
                  disabled={isTyping}
                />
                <Button
                  size="sm"
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-saffron hover:bg-saffron/90"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 font-govt">
                Powered by AI • For official info, visit india.gov.in
              </p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};