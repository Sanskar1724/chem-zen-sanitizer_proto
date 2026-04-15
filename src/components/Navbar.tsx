import { useState, useEffect } from "react";
import { Menu, X, FlaskConical } from "lucide-react";
import { useLocation } from "react-router-dom";

const homeLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Materials", href: "#materials" },
  { label: "Process", href: "#process" },
  { label: "Steps", href: "#steps" },
  { label: "Results", href: "#results" },
  { label: "Applications", href: "#applications" },
  { label: "Safety", href: "#safety" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isFactory = location.pathname === "/factory";

  const links = isFactory
    ? [{ label: "Home", href: "/" }, { label: "Production", href: "#factory-process" }]
    : [...homeLinks, { label: "Factory Animation", href: "/factory" }];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isRoute = (href: string) => href.startsWith("/");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
            <FlaskConical className="w-6 h-6 text-primary" />
            <span>SaniChem</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors ${
                  l.label === "Factory Animation"
                    ? "text-accent hover:text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden glass border-t border-border">
          <div className="px-4 py-4 space-y-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
