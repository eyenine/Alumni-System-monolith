import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Building2, GraduationCap, Lock, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const alumni = [
  {
    id: 1,
    name: "Dr. Mahmudul Hasan",
    batch: "1998",
    role: "Chief Technology Officer",
    company: "TechVentures BD",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    skills: ["Machine Learning", "Leadership", "Strategy"],
  },
  {
    id: 2,
    name: "Fatima Rahman",
    batch: "2005",
    role: "Director of Engineering",
    company: "Google Singapore",
    location: "Singapore",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    skills: ["Cloud Computing", "Team Management", "Go"],
  },
  {
    id: 3,
    name: "Kamal Ahmed",
    batch: "2010",
    role: "Founder & CEO",
    company: "DataPulse Analytics",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    skills: ["Entrepreneurship", "Data Science", "Python"],
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    batch: "2012",
    role: "Senior Product Manager",
    company: "Microsoft",
    location: "Seattle, USA",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    skills: ["Product Strategy", "Agile", "UX Design"],
  },
  {
    id: 5,
    name: "Rafiq Islam",
    batch: "2008",
    role: "VP of Engineering",
    company: "Pathao",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    skills: ["System Design", "Mobile Development", "Leadership"],
  },
  {
    id: 6,
    name: "Sabrina Akter",
    batch: "2015",
    role: "Machine Learning Engineer",
    company: "Meta",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    skills: ["Deep Learning", "PyTorch", "NLP"],
  },
  {
    id: 7,
    name: "Tanvir Hossain",
    batch: "2003",
    role: "Principal Architect",
    company: "Amazon Web Services",
    location: "Dublin, Ireland",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    skills: ["Cloud Architecture", "Distributed Systems", "Java"],
  },
  {
    id: 8,
    name: "Ayesha Khan",
    batch: "2018",
    role: "Full Stack Developer",
    company: "Stripe",
    location: "San Francisco, USA",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
    skills: ["React", "Node.js", "TypeScript"],
  },
];

const batchYears = ["All", "2018-2024", "2010-2017", "2000-2009", "Before 2000"];
const locations = ["All", "Bangladesh", "USA", "UK", "Singapore", "Other"];

export default function Directory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const filteredAlumni = alumni.filter((person) => {
    const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-hero-gradient relative overflow-hidden flex items-center min-h-[50vh]">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] left-[20%] w-[30rem] h-[30rem] bg-accent/10 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-[10%] right-[10%] w-[25rem] h-[25rem] bg-white/5 rounded-full blur-[80px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6 animate-fade-up">
              <GraduationCap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-white">Batches 1998 - 2024</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-up stagger-1 leading-tight">
              Alumni <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">Directory</span>
            </h1>
            <p className="text-xl text-blue-100/80 animate-fade-up stagger-2 max-w-2xl mx-auto">
              Connect with fellow IIT JU graduates across the globe. Find mentors, collaborators, and old friends.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 bg-background border-b border-border sticky top-[72px] z-30 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              <Input
                placeholder="Search by name, company, or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 bg-card border-border hover:border-accent/40 transition-colors h-11"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap md:flex-nowrap gap-4 w-full lg:w-auto">
              <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-card border-border hover:border-accent/40">
                  <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Batch Year" />
                </SelectTrigger>
                <SelectContent>
                  {batchYears.map((batch) => (
                    <SelectItem key={batch} value={batch}>
                      {batch}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-card border-border hover:border-accent/40">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Info Banner */}
          <div className="mb-10 p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-4 animate-fade-in">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <Lock className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-foreground font-medium">Limited Access</p>
              <p className="text-muted-foreground text-sm">
                Sign in to view contact information, send messages, and access full profiles.
              </p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAlumni.map((person) => (
              <div
                key={person.id}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 transition-all duration-300 text-center flex flex-col items-center"
              >
                {/* Avatar */}
                <div className="relative mb-6">
                  <Avatar className="w-28 h-28 border-4 border-muted group-hover:border-accent transition-colors duration-300 shadow-md">
                    <AvatarImage src={person.image} alt={person.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground font-display text-2xl">
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white dark:bg-navy-light text-xs font-bold px-2 py-0.5 rounded-full border border-border shadow-sm text-foreground">
                    Batch {person.batch}
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-display text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                  {person.name}
                </h3>

                <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1 w-full">
                  <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="text-sm truncate font-medium">{person.role}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-4">{person.company}</p>

                <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-5 bg-muted/50 py-1.5 px-3 rounded-full">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span className="text-xs font-medium">{person.location}</span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap justify-center gap-2 mt-auto">
                  {person.skills.slice(0, 2).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-[10px] px-2 py-0.5 bg-muted hover:bg-muted-foreground/10 text-muted-foreground">
                      {skill}
                    </Badge>
                  ))}
                  {person.skills.length > 2 && (
                    <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-muted hover:bg-muted-foreground/10 text-muted-foreground">
                      +{person.skills.length - 2}
                    </Badge>
                  )}
                </div>

                <div className="w-full mt-6">
                  <Button variant="outline" className="w-full border-border hover:bg-accent hover:text-white hover:border-accent transition-all duration-300">View Profile</Button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-16">
            <Button variant="outline" size="icon" disabled className="rounded-full w-10 h-10 border-border">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="gold" size="icon" className="rounded-full w-10 h-10 shadow-lg shadow-accent/20">1</Button>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 text-muted-foreground hover:text-foreground">2</Button>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 text-muted-foreground hover:text-foreground">3</Button>
            <span className="text-muted-foreground px-2">...</span>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 text-muted-foreground hover:text-foreground">10</Button>
            <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border hover:bg-accent/10 hover:text-accent hover:border-accent/20 transition-all">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
