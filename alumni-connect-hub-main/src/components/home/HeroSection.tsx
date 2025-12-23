import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Calendar, Briefcase, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "Alumni Members" },
  { icon: Calendar, value: "100+", label: "Events Yearly" },
  { icon: Briefcase, value: "500+", label: "Job Postings" },
  { icon: Award, value: "25+", label: "Years of Legacy" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[95vh] flex items-center bg-hero-gradient overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40rem] h-[40rem] bg-accent/20 rounded-full blur-[100px] animate-pulse-soft" />
        <div className="absolute top-[20%] right-[10%] w-[30rem] h-[30rem] bg-blue-500/10 rounded-full blur-[80px] animate-float" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50rem] h-[50rem] bg-accent/10 rounded-full blur-[120px] animate-pulse-soft" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 pt-24 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-10 animate-fade-up shadow-lg shadow-black/5 hover:bg-white/10 transition-colors cursor-default">
            <Award className="w-5 h-5 text-accent drop-shadow-md" />
            <span className="text-sm font-medium text-primary-foreground tracking-wide">
              Official Alumni Network of IIT, Jahangirnagar University
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 animate-fade-up stagger-1 leading-[1.1] tracking-tight drop-shadow-lg">
            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 drop-shadow-sm">Excellence</span>
            <br />
            Meets Connection
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-blue-100/80 max-w-2xl mx-auto mb-12 animate-fade-up stagger-2 leading-relaxed font-light">
            Join a thriving community of IIT JU graduates. Network with industry leaders,
            discover career opportunities, and stay connected with your alma mater.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20 animate-fade-up stagger-3">
            <Button
              variant="default"
              size="xl"
              className="bg-accent hover:bg-accent/90 text-navy-dark font-semibold shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all duration-300 transform hover:-translate-y-1 rounded-full px-8 h-14"
              asChild
            >
              <Link to="/register">
                Join the Network
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/30 hover:text-white backdrop-blur-sm transition-all duration-300 rounded-full px-8 h-14"
              asChild
            >
              <Link to="/directory">Explore Alumni</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-up stagger-4 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="relative group perspective"
              >
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:bg-white/10 hover:border-accent/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center mx-auto mb-4 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="font-display text-3xl font-bold text-white mb-1 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm text-blue-100/60 font-medium uppercase tracking-wider text-[10px]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
