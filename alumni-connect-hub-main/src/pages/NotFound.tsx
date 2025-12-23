import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <PublicLayout>
      <section className="pt-32 pb-24 min-h-screen flex items-center bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* 404 Number */}
            <div className="relative mb-8">
              <h1 className="font-display text-9xl md:text-[12rem] font-bold text-primary/20 select-none">
                404
              </h1>
              <div className="absolute inset-0 flex items-center justify-center">
                <AlertCircle className="w-24 h-24 md:w-32 md:h-32 text-accent animate-pulse-soft" />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Page Not Found
              </h2>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                The page you're looking for doesn't exist or has been moved. 
                Let's get you back on track.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button variant="gold" size="lg" asChild>
                <Link to="/">
                  <Home className="w-5 h-5 mr-2" />
                  Go to Homepage
                </Link>
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.history.back()}>
                <ArrowLeft className="w-5 h-5 mr-2" />
                Go Back
              </Button>
            </div>

            {/* Quick Links */}
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Popular Pages
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="ghost" asChild className="flex-col h-auto py-3">
                  <Link to="/">
                    <Home className="w-5 h-5 mb-2" />
                    <span className="text-sm">Home</span>
                  </Link>
                </Button>
                <Button variant="ghost" asChild className="flex-col h-auto py-3">
                  <Link to="/events">
                    <Search className="w-5 h-5 mb-2" />
                    <span className="text-sm">Events</span>
                  </Link>
                </Button>
                <Button variant="ghost" asChild className="flex-col h-auto py-3">
                  <Link to="/directory">
                    <Search className="w-5 h-5 mb-2" />
                    <span className="text-sm">Directory</span>
                  </Link>
                </Button>
                <Button variant="ghost" asChild className="flex-col h-auto py-3">
                  <Link to="/jobs">
                    <Search className="w-5 h-5 mb-2" />
                    <span className="text-sm">Jobs</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default NotFound;
