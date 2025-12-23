import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { clearTokens, getAuthUserIdFromToken, isAuthenticated } from "@/lib/http";
import { useToast } from "@/hooks/use-toast";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Directory", href: "/directory" },
  { name: "Jobs", href: "/jobs" },
  { name: "Contact", href: "/contact" },
  { name: "Profile", href: "/profile" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authed, setAuthed] = useState(isAuthenticated());
  const location = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setAuthed(isAuthenticated());
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;
  const isHomePage = location.pathname === "/";

  const handleLogout = () => {
    clearTokens();
    setAuthed(false);
    toast({ title: "Signed out" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
        isScrolled || !isHomePage
          ? "bg-white/80 dark:bg-navy/90 backdrop-blur-xl shadow-lg shadow-navy/5 border-b border-white/20 dark:border-navy-light/30 py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105",
              isScrolled || !isHomePage
                ? "bg-primary"
                : "bg-primary-foreground/10 backdrop-blur-sm"
            )}>
              <GraduationCap className={cn(
                "w-7 h-7",
                isScrolled || !isHomePage
                  ? "text-primary-foreground"
                  : "text-primary-foreground"
              )} />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "font-display text-xl font-bold transition-colors",
                isScrolled || !isHomePage
                  ? "text-foreground"
                  : "text-primary-foreground"
              )}>
                IIT JU
              </span>
              <span className={cn(
                "text-xs font-medium -mt-1 transition-colors",
                isScrolled || !isHomePage
                  ? "text-muted-foreground"
                  : "text-primary-foreground/70"
              )}>
                Alumni Network
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-all duration-300 link-underline",
                  isActive(link.href)
                    ? isScrolled || !isHomePage
                      ? "text-accent"
                      : "text-accent"
                    : isScrolled || !isHomePage
                      ? "text-muted-foreground hover:text-foreground"
                      : "text-primary-foreground/80 hover:text-primary-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {authed ? (
              <>
                <Button variant={isScrolled || !isHomePage ? "ghost" : "hero"} asChild>
                  <Link to="/profile">My Profile</Link>
                </Button>
                <Button
                  variant={isScrolled || !isHomePage ? "gold" : "hero-gold"}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant={isScrolled || !isHomePage ? "ghost" : "hero"} asChild>
                  <Link to="/login">Sign In</Link>
                </Button>
                <Button variant={isScrolled || !isHomePage ? "gold" : "hero-gold"} asChild>
                  <Link to="/register">Join Now</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={cn(
                "w-6 h-6",
                isScrolled || !isHomePage
                  ? "text-foreground"
                  : "text-primary-foreground"
              )} />
            ) : (
              <Menu className={cn(
                "w-6 h-6",
                isScrolled || !isHomePage
                  ? "text-foreground"
                  : "text-primary-foreground"
              )} />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-20 bg-card/98 backdrop-blur-md transition-all duration-300 z-40",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium py-3 px-4 rounded-lg transition-colors",
                  isActive(link.href)
                    ? "bg-accent/10 text-accent"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-border my-4" />
            <Button variant="outline" size="lg" asChild className="w-full">
              <Link to="/login" onClick={() => setIsOpen(false)}>Sign In</Link>
            </Button>
            <Button variant="gold" size="lg" asChild className="w-full">
              <Link to="/register" onClick={() => setIsOpen(false)}>Join Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
