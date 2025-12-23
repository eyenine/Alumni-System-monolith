import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Eye, Users, Calendar, Briefcase, GraduationCap, Globe, History } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "Registered Alumni" },
  { icon: Globe, value: "50+", label: "Countries" },
  { icon: Briefcase, value: "500+", label: "Job Placements" },
  { icon: Calendar, value: "25+", label: "Years of Excellence" },
];

const milestones = [
  { year: "1998", title: "Foundation", description: "IIT, Jahangirnagar University was established" },
  { year: "2005", title: "First Alumni Gathering", description: "50 alumni gathered for the first reunion" },
  { year: "2015", title: "Global Network", description: "Alumni network expanded to 30+ countries" },
  { year: "2020", title: "Digital Platform", description: "Launch of the official alumni portal" },
  { year: "2024", title: "5,000 Members", description: "Milestone of 5,000 registered alumni" },
  { year: "2025", title: "Global Summit", description: "First international alumni summit held in Dhaka" },
];

const team = [
  {
    name: "Prof. Dr. Ahmed Hossain",
    role: "Director, IIT JU",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Dr. Mahmudul Hasan",
    role: "Alumni Association President",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Fatima Rahman",
    role: "Vice President",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Kamal Ahmed",
    role: "General Secretary",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
];

export default function About() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-hero-gradient relative overflow-hidden min-h-[60vh] flex items-center">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse-soft" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-pulse-soft" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6 animate-fade-up">
              <span className="text-sm font-medium text-accent">Our Story</span>
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 animate-fade-up stagger-1 leading-tight">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500">Bridges</span> Between
              <br />Past, Present & Future
            </h1>
            <p className="text-xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed animate-fade-up stagger-2">
              The IIT JU Alumni Network connects graduates of the Institute of Information Technology,
              Jahangirnagar University, fostering lifelong relationships, professional growth, and shared success.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 bg-navy-dark border-b border-white/5 relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-2xl shadow-xl shadow-black/20 backdrop-blur-md bg-opacity-80">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center px-4 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-full bg-white/5 mx-auto mb-4 flex items-center justify-center border border-white/10 text-accent">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="font-display text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-blue-200/60 text-sm uppercase tracking-wider font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="group bg-card/50 hover:bg-card/80 backdrop-blur-sm rounded-3xl p-10 border border-border shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-navy/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Target className="w-8 h-8 text-navy" />
              </div>
              <h2 className="font-display text-3xl font-bold text-navy mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To create a vibrant, connected community of IIT JU alumni that supports professional
                development, fosters mentorship opportunities, and strengthens the bond between
                graduates and their alma mater. We aim to leverage our collective expertise and
                experience to benefit current students, fellow alumni, and the broader society.
              </p>
            </div>

            {/* Vision */}
            <div className="group bg-card/50 hover:bg-card/80 backdrop-blur-sm rounded-3xl p-10 border border-border shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Eye className="w-8 h-8 text-accent-dark" />
              </div>
              <h2 className="font-display text-3xl font-bold text-navy mb-6">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To be recognized as one of the most active and influential alumni networks in
                Bangladesh, known for driving innovation, supporting entrepreneurship, and making
                meaningful contributions to the technology sector and society at large. We envision
                a future where every IIT JU graduate feels connected and empowered.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold tracking-wider text-sm uppercase mb-3 block">Our Journey</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy">
              Key Milestones
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2 hidden md:block" />

              {/* Milestones */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                        <div className="font-display text-4xl font-bold text-accent/80 mb-2 group-hover:text-accent transition-colors">
                          {milestone.year}
                        </div>
                        <h3 className="font-display text-xl font-bold text-navy mb-3">
                          {milestone.title}
                        </h3>
                        <p className="text-slate-600">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="relative hidden md:flex items-center justify-center w-6 z-10">
                      <div className="w-4 h-4 rounded-full bg-accent border-[3px] border-white shadow-sm" />
                    </div>

                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold tracking-wider text-sm uppercase mb-3 block">Leadership</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-6">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground text-lg">
              Dedicated alumni and faculty members leading our community forward.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="group bg-card rounded-2xl p-6 border border-border/50 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 text-center"
              >
                <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-slate-100 group-hover:border-accent transition-colors duration-300 relative">
                  <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-navy mb-1 group-hover:text-accent transition-colors">
                  {member.name}
                </h3>
                <p className="text-slate-500 text-sm font-medium">{member.role}</p>

                <div className="flex justify-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-navy hover:text-accent">
                    <Globe className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy-dark relative overflow-hidden">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm border border-white/10 rotate-3 hover:rotate-6 transition-transform duration-300">
              <GraduationCap className="w-10 h-10 text-accent" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Join Our Growing Community
            </h2>
            <p className="text-blue-100/70 mb-10 text-lg">
              Become part of a network that supports your growth and keeps you connected.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button className="bg-accent hover:bg-accent/90 text-navy-dark font-semibold h-12 px-8 rounded-full" asChild>
                <Link to="/register">Register Now</Link>
              </Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 h-12 px-8 rounded-full" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
