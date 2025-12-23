import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Building2, Clock, Briefcase, Lock, ChevronLeft, ChevronRight, ExternalLink, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiGet, apiPost, getAuthUserIdFromToken } from "@/lib/http";
import { useToast } from "@/hooks/use-toast";

const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Internship"];
const remoteOptions = ["All", "Remote", "Hybrid", "On-site"];

type JobResponse = {
  id: number;
  title: string;
  company: string;
  location?: string;
  type?: string;
  remote?: boolean | string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  description?: string;
  status?: string;
  createdAt?: string;
};

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedRemote, setSelectedRemote] = useState("All");
  const { toast } = useToast();
  const navigate = useNavigate();
  const authUserId = getAuthUserIdFromToken();

  const jobsQuery = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const res = await apiGet<JobResponse[]>("/api/jobs");
      if (!res.success) throw new Error(res.message || "Failed to load jobs");
      return res.data || [];
    },
  });

  const applyMutation = useMutation({
    mutationFn: async (jobId: number) => {
      if (!authUserId) {
        navigate("/login");
        throw new Error("Please sign in to apply.");
      }
      const res = await apiPost(`/api/jobs/${jobId}/apply`, {
        authUserId,
        coverLetter: "Interested in this role.",
      });
      if (!res.success) throw new Error(res.message || "Could not submit application");
      return res.data;
    },
    onSuccess: () =>
      toast({ title: "Application submitted", description: "We'll notify the employer." }),
    onError: (err) =>
      toast({
        title: "Apply failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      }),
  });

  const filteredJobs = (jobsQuery.data || []).filter((job) => {
    const matchesSearch =
      job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All" || job.type === selectedType;
    const remoteLabel = job.remote === true ? "Remote" : job.remote === false ? "On-site" : job.remote;
    const matchesRemote = selectedRemote === "All" || remoteLabel === selectedRemote;
    return matchesSearch && matchesType && matchesRemote;
  });

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-hero-gradient relative overflow-hidden flex items-center min-h-[50vh]">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] right-[10%] w-[35rem] h-[35rem] bg-accent/5 rounded-full blur-[100px] animate-pulse-soft" />
          <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6 animate-fade-up">
              <Briefcase className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-white">Career Opportunities</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-up stagger-1 leading-tight">
              Job <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">Board</span>
            </h1>
            <p className="text-xl text-blue-100/80 animate-fade-up stagger-2 max-w-2xl mx-auto">
              Exclusive job opportunities from alumni-led companies and partner organizations. Advance your career today.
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
                placeholder="Search jobs or companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 bg-card border-border hover:border-accent/40 transition-colors h-11"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap md:flex-nowrap gap-4 w-full lg:w-auto">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-card border-border hover:border-accent/40">
                  <Briefcase className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  {jobTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedRemote} onValueChange={setSelectedRemote}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-card border-border hover:border-accent/40">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Work Mode" />
                </SelectTrigger>
                <SelectContent>
                  {remoteOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs List */}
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
                Sign in to view salary information, apply to jobs, and get personalized recommendations.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { label: "Active Jobs", value: "500+" },
              { label: "Companies", value: "150+" },
              { label: "New This Week", value: "50+" },
              { label: "Placements", value: "1,200+" }
            ].map((stat, i) => (
              <div key={stat.label} className="bg-card p-6 rounded-2xl border border-border text-center hover:shadow-lg transition-all duration-300">
                <div className="font-display text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-accent font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Jobs */}
          {jobsQuery.isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-12 h-12 rounded-full border-4 border-accent border-t-transparent animate-spin"></div>
              <p className="text-muted-foreground text-lg">Loading jobs...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="group bg-card rounded-2xl p-6 md:p-8 border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Logo */}
                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-muted flex items-center justify-center border border-border">
                      <Building2 className="w-8 h-8 text-muted-foreground/50" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                          <h3 className="font-display text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 mt-3 text-muted-foreground">
                            <div className="flex items-center gap-1.5 p-1.5 rounded-md hover:bg-muted transition-colors">
                              <Building2 className="w-4 h-4 text-accent" />
                              <span className="text-sm font-medium text-foreground">{job.company}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-4 h-4" />
                              <span className="text-sm">{job.location || "Location TBA"}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4" />
                              <span className="text-sm">
                                {job.createdAt
                                  ? new Date(job.createdAt).toLocaleDateString()
                                  : "Recently posted"}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary" className="bg-muted text-muted-foreground">{job.type || "Job"}</Badge>
                          <Badge
                            className={
                              job.remote === true
                                ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                                : job.remote === false
                                  ? "bg-blue-500/10 text-blue-600 border-blue-500/20"
                                  : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                            }
                            variant="outline"
                          >
                            {job.remote === true
                              ? "Remote"
                              : job.remote === false
                                ? "On-site"
                                : job.remote || "Hybrid"}
                          </Badge>
                          {job.salaryMin && job.salaryMax && (
                            <Badge variant="outline" className="font-mono">
                              {job.currency || "BDT"} {job.salaryMin.toLocaleString()} - {job.salaryMax.toLocaleString()}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Description & CTA */}
                      <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-6 border-t border-border/50">
                        <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                          {job.description || "No description provided yet."}
                        </p>
                        <Button
                          variant="gold"
                          size="sm"
                          className="shrink-0 px-6"
                          disabled={applyMutation.isPending}
                          onClick={() => applyMutation.mutate(job.id)}
                        >
                          {applyMutation.isPending ? "Applying..." : authUserId ? "Apply Now" : "Sign in to apply"}
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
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
            <span className="text-muted-foreground px-2">...</span>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 text-muted-foreground hover:text-foreground">20</Button>
            <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border hover:bg-accent/10 hover:text-accent hover:border-accent/20 transition-all">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
