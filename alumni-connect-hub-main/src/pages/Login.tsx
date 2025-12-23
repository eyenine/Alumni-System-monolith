import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { GraduationCap, Mail, Lock, ArrowRight, Chrome } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiPost, storeTokens } from "@/lib/http";

type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await apiPost<AuthResponse>("/api/auth/login", {
        email,
        password,
      });

      if (!response.success || !response.data?.accessToken) {
        throw new Error(response.message || "Unable to sign in");
      }

      storeTokens(response.data.accessToken, response.data.refreshToken);

      toast({
        title: "Welcome back!",
        description: "You have successfully signed in.",
      });
      navigate("/");
    } catch (err) {
      toast({
        title: "Sign in failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10 animate-fade-in">
        <div className="w-full max-w-md">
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
          <div className="mb-10">
            <h1 className="font-display text-4xl font-bold text-foreground mb-3 tracking-tight">
              Welcome <span className="text-gradient-gold">Back</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Sign in to access your alumni dashboard and connect with your network.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-base font-medium">Email Address</Label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors duration-300 z-10" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 bg-muted/40 border-border focus:border-accent/50 focus:ring-accent/20 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-base font-medium">Password</Label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-accent font-medium hover:text-accent-light transition-colors hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors duration-300 z-10" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 h-12 bg-muted/40 border-border focus:border-accent/50 focus:ring-accent/20 transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" className="border-muted-foreground/30 data-[state=checked]:bg-accent data-[state=checked]:border-accent" />
              <Label htmlFor="remember" className="text-sm font-normal text-muted-foreground cursor-pointer select-none">
                Remember me for 30 days
              </Label>
            </div>

            <Button
              type="submit"
              variant="gold"
              size="xl"
              className="w-full text-base font-semibold shadow-xl shadow-accent/10 hover:shadow-accent/20 transition-all duration-300 transform hover:-translate-y-0.5"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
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
            <Button variant="outline" size="lg" className="h-12 border-border hover:bg-muted hover:border-accent/30 transition-all">
              <Chrome className="w-5 h-5 mr-2" />
              Google
            </Button>
            <Button variant="outline" size="lg" className="h-12 border-border hover:bg-muted hover:border-accent/30 transition-all">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </Button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-muted-foreground mt-8">
            Don't have an account?{" "}
            <Link to="/register" className="text-accent font-semibold hover:text-accent-light hover:underline transition-all">
              Register now
            </Link>
          </p>
        </div>
      </div>

      {/* Right Panel - Visual */}
      <div className="hidden lg:flex flex-1 bg-hero-gradient relative overflow-hidden items-center justify-center p-12">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 -left-20 w-[40rem] h-[40rem] bg-accent/5 rounded-full blur-[100px] animate-pulse-soft" />
        <div className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-white/5 rounded-full blur-[80px]" />

        <div className="relative z-10 text-center max-w-lg animate-fade-up">
          <div className="w-28 h-28 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 mx-auto mb-10 flex items-center justify-center shadow-2xl shadow-black/20 animate-float">
            <GraduationCap className="w-14 h-14 text-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Connect. Grow. <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500">Succeed.</span>
          </h2>
          <p className="text-blue-100/80 text-xl leading-relaxed mb-12">
            Join thousands of IIT JU alumni who are networking, sharing opportunities,
            and making an impact together.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8">
            {[
              { label: "Members", value: "5K+" },
              { label: "Jobs Posted", value: "500+" },
              { label: "Events", value: "100+" }
            ].map((stat) => (
              <div key={stat.label} className="text-center group p-4 rounded-xl hover:bg-white/5 transition-colors cursor-default">
                <div className="font-display text-3xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-sm text-accent font-medium uppercase tracking-wider opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
