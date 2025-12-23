import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiGet, apiPost, getAuthUserIdFromToken } from "@/lib/http";
import { useToast } from "@/hooks/use-toast";
import { User, MapPin, Building2, GraduationCap, Save, Loader2, Camera } from "lucide-react";

type ProfileResponse = {
  id?: number;
  authUserId: number;
  firstName: string;
  lastName: string;
  headline?: string;
  bio?: string;
  city?: string;
  country?: string;
  graduationYear?: number;
};

type ProfileForm = Omit<ProfileResponse, "id">;

const emptyProfile = (authUserId: number): ProfileForm => ({
  authUserId,
  firstName: "",
  lastName: "",
  headline: "",
  bio: "",
  city: "",
  country: "",
  graduationYear: undefined,
});

const Profile = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const authUserId = getAuthUserIdFromToken();
  const [form, setForm] = useState<ProfileForm | null>(
    authUserId ? emptyProfile(authUserId) : null
  );

  useEffect(() => {
    if (!authUserId) {
      toast({
        title: "Sign in required",
        description: "Please sign in to view or edit your profile.",
        variant: "destructive",
      });
      navigate("/login");
    }
  }, [authUserId, navigate, toast]);

  const profileQuery = useQuery({
    queryKey: ["profile", authUserId],
    enabled: Boolean(authUserId),
    queryFn: async () => {
      const res = await apiGet<ProfileResponse>(`/api/profiles/${authUserId}`);
      // If not found or not successful, return null so the form stays empty (new profile)
      if (!res.success || !res.data) return null;
      return res.data;
    },
  });

  useEffect(() => {
    if (profileQuery.data && authUserId) {
      const { graduationYear, ...rest } = profileQuery.data;
      setForm({
        ...rest,
        graduationYear: graduationYear ?? undefined,
      });
    } else if (authUserId && form === null) {
      setForm(emptyProfile(authUserId));
    }
  }, [profileQuery.data, authUserId]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveMutation = useMutation({
    mutationFn: async (payload: ProfileForm) => {
      const res = await apiPost<ProfileResponse>("/api/profiles", payload);
      if (!res.success) throw new Error(res.message || "Could not save profile");
      return res.data;
    },
    onSuccess: () => {
      toast({ title: "Profile saved", description: "Your profile has been updated." });
      profileQuery.refetch();
    },
    onError: (err) =>
      toast({
        title: "Save failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      }),
  });

  const handleChange = (field: keyof ProfileForm, value: string) => {
    if (!form) return;
    setForm((prev) => ({
      ...(prev as ProfileForm),
      [field]: field === "graduationYear" ? (value ? Number(value) : undefined) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    saveMutation.mutate(form);
  };

  return (
    <PublicLayout>
      {/* Hero Banner */}
      <section className="pt-32 pb-48 bg-hero-gradient relative overflow-hidden">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6 animate-fade-up">
            <User className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-white">Alumni Profile</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-up stagger-1">
            Manage Your <span className="text-gradient-gold">Profile</span>
          </h1>
          <p className="text-blue-100/80 text-lg max-w-2xl mx-auto animate-fade-up stagger-2">
            Keep your information up to date to help fellow alumni find and connect with you.
          </p>
        </div>
      </section>

      {/* Profile Content */}
      <section className="pb-24 -mt-32 relative z-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto backdrop-blur-xl bg-card/80 border-white/10 shadow-2xl overflow-hidden animate-fade-up stagger-3">
            <div className="h-32 bg-gradient-to-r from-navy-light to-navy relative">
              <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
              <Button variant="outline" size="sm" className="absolute top-4 right-4 bg-black/20 border-white/20 text-white hover:bg-black/40 backdrop-blur-md">
                <Camera className="w-4 h-4 mr-2" />
                Change Cover
              </Button>
            </div>

            <div className="px-8 pb-8">
              {/* Avatar */}
              <div className="relative -mt-16 mb-8 flex flex-col md:flex-row items-end md:items-end gap-6">
                <div className="w-32 h-32 rounded-3xl bg-navy border-4 border-card shadow-xl flex items-center justify-center relative group overflow-hidden">
                  <span className="text-4xl font-bold text-accent">
                    {form?.firstName?.[0]}{form?.lastName?.[0]}
                  </span>
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1 mb-2">
                  <h2 className="text-3xl font-bold text-foreground font-display flex items-center gap-3">
                    {form?.firstName} {form?.lastName}
                    <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">Alumni</Badge>
                  </h2>
                  <p className="text-muted-foreground text-lg">{form?.headline || "Add a headline to your profile"}</p>
                </div>
              </div>

              <form className="space-y-8" onSubmit={handleSubmit}>
                {/* Personal Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <User className="w-5 h-5 text-accent" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First name</Label>
                      <Input
                        id="firstName"
                        value={form?.firstName || ""}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        required
                        className="bg-muted/50 border-border focus:bg-background transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last name</Label>
                      <Input
                        id="lastName"
                        value={form?.lastName || ""}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                        required
                        className="bg-muted/50 border-border focus:bg-background transition-colors"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="headline">Headline</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="headline"
                          placeholder="e.g., Senior Software Engineer at Google"
                          value={form?.headline || ""}
                          onChange={(e) => handleChange("headline", e.target.value)}
                          className="pl-10 bg-muted/50 border-border focus:bg-background transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location & Education */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <MapPin className="w-5 h-5 text-accent" />
                    Location & Education
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={form?.city || ""}
                        onChange={(e) => handleChange("city", e.target.value)}
                        className="bg-muted/50 border-border focus:bg-background transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={form?.country || ""}
                        onChange={(e) => handleChange("country", e.target.value)}
                        className="bg-muted/50 border-border focus:bg-background transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="graduationYear">Graduation Year</Label>
                      <div className="relative">
                        <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="graduationYear"
                          type="number"
                          placeholder="2020"
                          value={form?.graduationYear?.toString() || ""}
                          onChange={(e) => handleChange("graduationYear", e.target.value)}
                          className="pl-10 bg-muted/50 border-border focus:bg-background transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <Textarea className="w-5 h-5 text-accent" />
                    About
                  </h3>
                  <div className="space-y-2">
                    <Label htmlFor="bio" className="sr-only">Bio</Label>
                    <Textarea
                      id="bio"
                      rows={5}
                      placeholder="Share a short bio about your professional journey..."
                      value={form?.bio || ""}
                      onChange={(e) => handleChange("bio", e.target.value)}
                      className="bg-muted/50 border-border focus:bg-background transition-colors resize-none"
                    />
                    <p className="text-xs text-muted-foreground text-right">0/500 characters</p>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-border">
                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    disabled={saveMutation.isPending || profileQuery.isLoading}
                    className="shadow-lg shadow-accent/20"
                  >
                    {saveMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" /> Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Profile;

