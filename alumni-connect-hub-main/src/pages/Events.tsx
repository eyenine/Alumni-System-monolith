import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Search, Filter, ChevronLeft, ChevronRight, Share2, Clock } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiGet, apiPost, getAuthUserIdFromToken } from "@/lib/http";
import { useToast } from "@/hooks/use-toast";

const categories = ["All", "Reunion", "Workshop", "Career", "Networking", "Social"];
const types = ["All", "In-Person", "Virtual"];

type EventResponse = {
  id: number;
  title: string;
  description?: string;
  category?: string;
  startAt: string;
  endAt: string;
  location?: string;
  city?: string;
  country?: string;
  virtual?: boolean;
  rsvpCount?: number;
};

export default function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const { toast } = useToast();
  const navigate = useNavigate();
  const authUserId = getAuthUserIdFromToken();

  const eventsQuery = useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      const res = await apiGet<EventResponse[]>("/api/events");
      if (!res.success) throw new Error(res.message || "Failed to load events");
      return res.data || [];
    },
  });

  const rsvpMutation = useMutation({
    mutationFn: async (eventId: number) => {
      if (!authUserId) {
        navigate("/login");
        throw new Error("Please sign in to RSVP");
      }
      const res = await apiPost(`/api/events/${eventId}/rsvps`, {
        authUserId,
        status: "GOING",
      });
      if (!res.success) throw new Error(res.message || "Unable to RSVP");
      return res.data;
    },
    onSuccess: () => {
      toast({ title: "RSVP saved", description: "See you at the event!" });
      eventsQuery.refetch();
    },
    onError: (err) => {
      toast({
        title: "RSVP failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredEvents = (eventsQuery.data || []).filter((event) => {
    const matchesSearch =
      event.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const isVirtual = event.virtual === true;
    const matchesType =
      selectedType === "All" ||
      (selectedType === "Virtual" && isVirtual) ||
      (selectedType === "In-Person" && !isVirtual);
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-hero-gradient relative overflow-hidden flex items-center min-h-[50vh]">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-accent/10 rounded-full blur-[80px] animate-pulse-soft" />
          <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6 animate-fade-up">
              <Calendar className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-white">Community Events</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-up stagger-1 leading-tight">
              Upcoming <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">Events</span>
            </h1>
            <p className="text-xl text-blue-100/80 animate-fade-up stagger-2 max-w-2xl mx-auto">
              Join networking events, workshops, reunions, and more. Stay connected with the vibrant IIT JU alumni community.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background border-b border-border sticky top-[72px] z-30 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 bg-card border-border hover:border-accent/40 transition-colors h-11"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap md:flex-nowrap gap-4 w-full lg:w-auto">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-card border-border hover:border-accent/40">
                  <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-card border-border hover:border-accent/40">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Event Type" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          {eventsQuery.isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-12 h-12 rounded-full border-4 border-accent border-t-transparent animate-spin"></div>
              <p className="text-muted-foreground text-lg">Loading events...</p>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">No events found</h3>
              <p className="text-muted-foreground text-lg mb-8">We couldn't find any events matching your criteria.</p>
              <Button onClick={() => { setSearchQuery(""); setSelectedCategory("All"); setSelectedType("All"); }} variant="gold">
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  className="group bg-card rounded-3xl overflow-hidden border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 flex flex-col h-full"
                >
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden">
                    <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors z-10" />
                    <img
                      src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop"
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 push-in">
                      <Badge
                        className={`backdrop-blur-md border border-white/10 shadow-lg ${event.virtual
                          ? "bg-emerald-500/90 hover:bg-emerald-600/90 text-white"
                          : "bg-blue-600/90 hover:bg-blue-700/90 text-white"
                          }`}
                      >
                        {event.virtual ? "Virtual" : "In-Person"}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 z-20">
                      <Badge variant="outline" className="bg-white/90 text-navy font-bold border-white/20 backdrop-blur-md shadow-lg">
                        {event.category || "General"}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex gap-4 mb-4">
                      <div className="flex-shrink-0 w-14 h-14 bg-accent/10 rounded-2xl flex flex-col items-center justify-center text-accent border border-accent/20">
                        <span className="text-xs font-bold uppercase">{new Date(event.startAt).toLocaleString('default', { month: 'short' })}</span>
                        <span className="text-xl font-bold leading-none">{new Date(event.startAt).getDate()}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors line-clamp-2 leading-tight">
                          {event.title}
                        </h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(event.startAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-6 line-clamp-2 flex-1">
                      {event.description || "Join us for this exciting event. More details coming soon."}
                    </p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground bg-muted/50 p-3 rounded-xl">
                        <MapPin className="w-4 h-4 text-accent" />
                        <span className="font-medium text-foreground/80 truncate">
                          {event.location || event.city || event.country || "Location TBA"}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground px-3">
                        <Users className="w-4 h-4 text-accent" />
                        <span>{event.rsvpCount || 0} attending</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-3 mt-auto pt-6 border-t border-border">
                      <Button
                        variant="gold"
                        className="flex-1 font-semibold shadow-lg shadow-accent/20"
                        disabled={rsvpMutation.isPending}
                        onClick={() => rsvpMutation.mutate(event.id)}
                      >
                        {rsvpMutation.isPending ? "Saving..." : authUserId ? "RSVP Now" : "Sign in to RSVP"}
                      </Button>
                      <Button variant="outline" size="icon" className="border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-16">
            <Button variant="outline" size="icon" disabled className="rounded-full w-10 h-10 border-border">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="gold" size="icon" className="rounded-full w-10 h-10 shadow-lg shadow-accent/20">1</Button>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 text-muted-foreground hover:text-foreground">2</Button>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 text-muted-foreground hover:text-foreground">3</Button>
            <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border hover:bg-accent/10 hover:text-accent hover:border-accent/20 transition-all">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
