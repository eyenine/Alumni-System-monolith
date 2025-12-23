import { Calendar, MapPin, Users, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const upcomingEvents = [
  {
    id: 1,
    title: "Annual Alumni Reunion 2024",
    date: "March 15, 2024",
    time: "6:00 PM - 10:00 PM",
    location: "IIT JU Campus, Main Auditorium",
    type: "In-Person",
    attendees: 250,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop",
    featured: true,
  },
  {
    id: 2,
    title: "Tech Talk: AI in Bangladesh",
    date: "February 28, 2024",
    time: "7:00 PM - 9:00 PM",
    location: "Virtual (Zoom)",
    type: "Virtual",
    attendees: 180,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop",
    featured: false,
  },
  {
    id: 3,
    title: "Career Mentorship Workshop",
    date: "March 5, 2024",
    time: "4:00 PM - 6:00 PM",
    location: "IIT JU Conference Hall",
    type: "In-Person",
    attendees: 75,
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=250&fit=crop",
    featured: false,
  },
];

export function UpcomingEvents() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="badge-gold mb-4">Upcoming Events</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Don't Miss Out
            </h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-xl">
              Join networking events, workshops, and reunions. Stay connected with your community.
            </p>
          </div>
          <Button variant="navy-outline" asChild>
            <Link to="/events">
              View All Events
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Event */}
          <div className="lg:col-span-2 lg:row-span-2">
            <div className="group relative h-full bg-card rounded-2xl overflow-hidden border border-border card-hover">
              {/* Image */}
              <div className="relative h-72 lg:h-full lg:absolute lg:inset-0">
                <img
                  src={upcomingEvents[0].image}
                  alt={upcomingEvents[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative lg:absolute lg:bottom-0 lg:left-0 lg:right-0 p-8">
                <Badge className="bg-accent text-accent-foreground mb-4">
                  Featured Event
                </Badge>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
                  {upcomingEvents[0].title}
                </h3>
                <div className="flex flex-wrap gap-4 text-primary-foreground/80 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{upcomingEvents[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{upcomingEvents[0].time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{upcomingEvents[0].location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{upcomingEvents[0].attendees}+ attending</span>
                  </div>
                </div>
                <Button variant="hero-gold" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
          </div>

          {/* Other Events */}
          {upcomingEvents.slice(1).map((event) => (
            <div
              key={event.id}
              className="group bg-card rounded-2xl overflow-hidden border border-border card-hover"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge
                  className={`absolute top-4 left-4 ${
                    event.type === "Virtual"
                      ? "bg-success text-success-foreground"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  {event.type}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {event.title}
                </h3>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span className="text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="text-sm">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span className="text-sm">{event.attendees} attending</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
