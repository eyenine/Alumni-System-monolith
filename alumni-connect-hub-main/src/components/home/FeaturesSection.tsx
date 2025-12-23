import { Users, Briefcase, Calendar, MessageSquare, Award, BookOpen } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Alumni Directory",
    description: "Connect with fellow graduates across industries and continents. Find mentors, collaborators, and old friends.",
  },
  {
    icon: Briefcase,
    title: "Job Board",
    description: "Exclusive job postings from alumni-led companies and partner organizations. Advance your career.",
  },
  {
    icon: Calendar,
    title: "Events & Reunions",
    description: "Stay updated with networking events, workshops, and annual reunions. Never miss a gathering.",
  },
  {
    icon: MessageSquare,
    title: "Community Forums",
    description: "Engage in discussions, share knowledge, and stay connected with the IIT JU community.",
  },
  {
    icon: Award,
    title: "Mentorship Program",
    description: "Give back or get guidance. Our mentorship program connects students with experienced alumni.",
  },
  {
    icon: BookOpen,
    title: "Resource Library",
    description: "Access career guides, interview tips, and exclusive content shared by successful alumni.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-gold mb-4">Platform Features</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need to <span className="text-gradient-gold">Thrive</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our platform offers comprehensive tools to help you network, grow professionally, 
            and stay connected with the IIT JU community.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-2xl p-8 border border-border card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center mb-6 shadow-gold group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-accent-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>

              {/* Hover Accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
