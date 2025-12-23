import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-hero-gradient pattern-grid relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 -left-32 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent mb-8 shadow-gold">
            <GraduationCap className="w-10 h-10 text-accent-foreground" />
          </div>

          {/* Heading */}
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Reconnect with Your
            <span className="text-gradient-gold block mt-2">Alma Mater?</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10">
            Join thousands of IIT JU alumni who are already networking, sharing opportunities, 
            and making an impact together. Your journey continues here.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero-gold" size="xl" asChild>
              <Link to="/register">
                <Sparkles className="w-5 h-5 mr-2" />
                Register as Alumni
              </Link>
            </Button>
            <Button variant="hero" size="xl" asChild>
              <Link to="/login">
                Already a Member? Sign In
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-primary-foreground/60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-sm">Free to Join</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-sm">Verified Alumni Only</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-sm">Privacy Protected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
