import { Quote, Linkedin, ExternalLink } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const featuredAlumni = [
  {
    name: "Dr. Mahmudul Hasan",
    batch: "1998",
    role: "CTO",
    company: "TechVentures BD",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    quote: "IIT JU gave me the foundation to build innovations that matter. The alumni network continues to inspire me every day.",
    linkedin: "#",
  },
  {
    name: "Fatima Rahman",
    batch: "2005",
    role: "Director of Engineering",
    company: "Google Singapore",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    quote: "The connections I made at IIT JU opened doors I never imagined. Our alumni community is truly global.",
    linkedin: "#",
  },
  {
    name: "Kamal Ahmed",
    batch: "2010",
    role: "Founder & CEO",
    company: "DataPulse Analytics",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    quote: "From classroom to boardroom, the values instilled at IIT JU guide my entrepreneurial journey.",
    linkedin: "#",
  },
];

export function FeaturedAlumni() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-navy mb-4">Success Stories</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Meet Our <span className="text-gradient-gold">Distinguished</span> Alumni
          </h2>
          <p className="text-lg text-muted-foreground">
            Our graduates are making waves across the globe. Here are some of their inspiring stories.
          </p>
        </div>

        {/* Alumni Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredAlumni.map((alumni, index) => (
            <div
              key={alumni.name}
              className="group bg-card rounded-2xl overflow-hidden border border-border card-hover"
            >
              {/* Quote Section */}
              <div className="relative p-8 pb-6">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-accent/20" />
                <p className="text-foreground/80 italic relative z-10">
                  "{alumni.quote}"
                </p>
              </div>

              {/* Profile Section */}
              <div className="px-8 pb-8">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16 border-2 border-accent">
                    <AvatarImage src={alumni.image} alt={alumni.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground font-display text-lg">
                      {alumni.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {alumni.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {alumni.role} at {alumni.company}
                    </p>
                    <p className="text-xs text-accent font-medium">
                      Batch of {alumni.batch}
                    </p>
                  </div>
                </div>

                {/* LinkedIn Link */}
                <a
                  href={alumni.linkedin}
                  className="mt-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Bottom Accent */}
              <div className="h-1 bg-gold-gradient" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="navy-outline" size="lg">
            View All Success Stories
          </Button>
        </div>
      </div>
    </section>
  );
}
