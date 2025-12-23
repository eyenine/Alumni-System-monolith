import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, Mail, Lock, User, Calendar, ArrowRight, Chrome, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiPost, storeTokens } from "@/lib/http";

type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
};

const graduationYears = Array.from({ length: 30 }, (_, i) => (new Date().getFullYear() - i).toString());

const benefits = [
  "Access exclusive job board",
  "Connect with 5,000+ alumni",
  "Join mentorship programs",
  "Attend networking events",
];

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    graduationYear: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password mismatch",
        description: "Please ensure your passwords match.",
        variant: "destructive",
      });
      return;
    }

    if (!agreed) {
      toast({
        title: "Terms required",
        description: "Please agree to the terms and conditions.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiPost<AuthResponse>("/api/auth/register", {
        email: formData.email,
        password: formData.password,
      });

      if (!response.success || !response.data?.accessToken) {
        throw new Error(response.message || "Registration failed");
      }

      storeTokens(response.data.accessToken, response.data.refreshToken);

      toast({
        title: "Registration successful!",
        description: "Your account has been created.",
      });
      navigate("/");
    } catch (err) {
      toast({
        title: "Registration failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Panel - Visual */}
      <div className="hidden lg:flex flex-1 bg-hero-gradient relative overflow-hidden items-center justify-center p-12">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 -right-20 w-[35rem] h-[35rem] bg-accent/5 rounded-full blur-[100px] animate-pulse-soft" />
        <div className="absolute bottom-1/4 -left-20 w-[30rem] h-[30rem] bg-white/5 rounded-full blur-[80px]" />

        <div className="relative z-10 max-w-lg animate-fade-up">
          <div className="w-24 h-24 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 mb-8 flex items-center justify-center shadow-gold animate-float">
            <GraduationCap className="w-12 h-12 text-accent" />
          </div>

          <h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">
            Join the IIT JU <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500">Alumni Network</span>
          </h2>
          <p className="text-blue-100/80 mb-10 text-lg">
            Become part of a thriving community of graduates making waves across industries.
          </p>

          {/* Benefits */}
          <div className="space-y-4 mb-12">
            {benefits.map((benefit, i) => (
              <div key={benefit} className="flex items-center gap-3 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20">
                  <CheckCircle className="w-4 h-4 text-accent" />
                </div>
                <span className="text-white/90 font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-8 p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl">
            <p className="text-blue-100/90 italic mb-4 leading-relaxed">
              "This platform helped me land my dream job through alumni connections.
              The network is incredibly supportive!"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-amber-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold">AR</span>
              </div>
              <div>
                <div className="text-white font-bold">Anika Rahman</div>
                <div className="text-accent text-sm font-medium">Batch of 2019</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto bg-background">
        <div className="w-full max-w-md py-8 animate-fade-in">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-10 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy to-navy-light border border-white/10 flex items-center justify-center shadow-lg group-hover:shadow-accent/20 transition-all duration-300">
              <GraduationCap className="w-7 h-7 text-accent" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold text-foreground tracking-tight group-hover:text-accent transition-colors">IIT JU</span>
              <span className="text-xs text-muted-foreground font-medium tracking-wider uppercase">Alumni Network</span>
            </div>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-4xl font-bold text-foreground mb-3 tracking-tight">
              Create <span className="text-gradient-gold">Account</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Join the alumni community in just a few steps
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="font-medium">First Name</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    className="pl-10 h-11 bg-muted/40 border-border focus:border-accent/50 focus:ring-accent/20"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="font-medium">Last Name</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    className="pl-10 h-11 bg-muted/40 border-border focus:border-accent/50 focus:ring-accent/20"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="font-medium">Email Address</Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="pl-10 h-11 bg-muted/40 border-border focus:border-accent/50 focus:ring-accent/20"
                  required
                />
              </div>
            </div>

            {/* Graduation Year */}
            <div className="space-y-2">
              <Label htmlFor="graduationYear" className="font-medium">Graduation Year</Label>
              <Select
                value={formData.graduationYear}
                onValueChange={(value) => handleChange("graduationYear", value)}
              >
                <SelectTrigger className="h-11 bg-muted/40 border-border focus:ring-accent/20 hover:border-accent/40">
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Select year" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {graduationYears.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="font-medium">Password</Label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className="pl-10 h-11 bg-muted/40 border-border focus:border-accent/50 focus:ring-accent/20"
                  required
                  minLength={8}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Must be at least 8 characters
              </p>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="font-medium">Confirm Password</Label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  className="pl-10 h-11 bg-muted/40 border-border focus:border-accent/50 focus:ring-accent/20"
                  required
                />
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3 bg-muted/20 p-4 rounded-xl border border-border">
              <Checkbox
                id="terms"
                checked={agreed}
                onCheckedChange={(checked) => setAgreed(checked as boolean)}
                className="mt-1 border-muted-foreground/30 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
              />
              <Label htmlFor="terms" className="text-sm font-normal leading-relaxed text-muted-foreground cursor-pointer">
                I agree to the{" "}
                <Link to="#" className="text-accent font-medium hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link to="#" className="text-accent font-medium hover:underline">
                  Privacy Policy
                </Link>
              </Label>
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              className="w-full h-12 text-base font-semibold shadow-xl shadow-accent/10 hover:shadow-accent/20 transform hover:-translate-y-0.5 transition-all"
              disabled={isLoading}
            >
              {isLoading ? "Creating account..." : "Create Account"}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-muted-foreground font-medium">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" size="lg" className="h-11 border-border hover:bg-muted hover:border-accent/30 transition-all">
              <Chrome className="w-5 h-5 mr-2" />
              Google
            </Button>
            <Button variant="outline" size="lg" className="h-11 border-border hover:bg-muted hover:border-accent/30 transition-all">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </Button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-muted-foreground mt-8">
            Already have an account?{" "}
            <Link to="/login" className="text-accent font-semibold hover:text-accent-light hover:underline transition-all">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
