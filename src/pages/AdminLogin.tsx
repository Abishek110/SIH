import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FlagAnimation } from "@/components/ui/flag-animation";
import { Link } from "react-router-dom";
import { Shield, Mail, Lock, Eye, EyeOff, ArrowLeft, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20 bg-gradient-card">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
              <div className="bg-gradient-hero rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-govt">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold text-primary mb-2">Admin Portal</h1>
              <p className="text-muted-foreground">
                Government staff login for complaint management
              </p>
            </div>

            <Alert className="mb-6 border-saffron bg-saffron-light">
              <AlertTriangle className="h-4 w-4 text-saffron" />
              <AlertDescription className="text-saffron font-medium">
                This portal is restricted to authorized government personnel only.
              </AlertDescription>
            </Alert>

            <Card className="shadow-govt">
              <CardHeader className="text-center pb-4">
                <FlagAnimation className="h-8 mb-4" />
                <CardTitle className="text-primary">Administrative Access</CardTitle>
                <CardDescription>
                  Enter your government credentials to access the admin dashboard
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Official Email ID</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="admin-email" 
                      type="email" 
                      placeholder="admin@department.gov.in"
                      className="pl-10 shadow-card"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="admin-password" 
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your secure password"
                      className="pl-10 pr-10 shadow-card"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <select 
                    id="department" 
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground shadow-card focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select your department</option>
                    <option value="municipal">Municipal Corporation</option>
                    <option value="police">Police Department</option>
                    <option value="electricity">Electricity Board</option>
                    <option value="water">Water Department</option>
                    <option value="transport">Transport Authority</option>
                    <option value="health">Health Department</option>
                  </select>
                </div>
                
                <Button className="w-full" variant="govt-primary" size="lg">
                  <Shield className="w-5 h-5 mr-2" />
                  Access Admin Dashboard
                </Button>
                
                <div className="text-center pt-4 space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <Link to="/admin-help" className="text-primary hover:underline">
                      Need help accessing your account?
                    </Link>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    For technical support, contact IT Helpdesk: +91-11-XXXX-XXXX
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <div className="text-center mt-8 text-sm text-muted-foreground">
              <p>
                Unauthorized access is strictly prohibited and may result in legal action.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};