import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const services = [
  { name: "Gym Membership", path: "/services/gym-membership" },
  { name: "1-on-1 Personal Training", path: "/services/personal-training" },
  { name: "Small Group Training", path: "/services/small-group-training" },
  { name: "12-Week Transformation", path: "/services/body-transformation" },
  { name: "Strength & Conditioning", path: "/services/strength-conditioning" },
];

const locations = [
  { name: "Round Rock, TX", path: "/locations/round-rock" },
  { name: "Cedar Park, TX", path: "/locations/cedar-park" },
  { name: "Pflugerville, TX", path: "/locations/pflugerville" },
  { name: "Georgetown, TX", path: "/locations/georgetown" },
  { name: "Kyle, TX", path: "/locations/kyle" },
  { name: "Buda, TX", path: "/locations/buda" },
  { name: "Lakeway, TX", path: "/locations/lakeway" },
  { name: "Manor, TX", path: "/locations/manor" },
  { name: "Hutto, TX", path: "/locations/hutto" },
  { name: "Nationwide / Remote", path: "/locations/remote" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="font-heading text-2xl lg:text-3xl text-foreground tracking-widest">
            IRON<span className="text-primary">EDGE</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <Link to="/" className="px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">About</Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">
                Services <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-card border border-border rounded-lg shadow-xl py-2 w-64">
                  <Link to="/services" className="block px-4 py-2 text-sm font-semibold text-primary hover:bg-accent transition-colors">
                    All Services
                  </Link>
                  <div className="border-t border-border my-1" />
                  {services.map((s) => (
                    <Link key={s.path} to={s.path} className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-accent transition-colors">
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Locations Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">
                Locations <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-card border border-border rounded-lg shadow-xl py-2 w-56">
                  {locations.map((l) => (
                    <Link key={l.path} to={l.path} className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-accent transition-colors">
                      {l.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/reviews" className="px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">Reviews</Link>
            <Link to="/specials" className="px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">Specials</Link>
            <Link to="/contact" className="px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">Contact</Link>
          </div>

          {/* Phone + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:5125553847" className="flex items-center gap-2 text-foreground font-bold text-sm hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              (512) 555-3847
            </a>
            <Button variant="nav" size="sm" asChild>
              <Link to="/specials">Claim Free Trial</Link>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-foreground p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-background border-t border-border max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-semibold text-foreground hover:text-primary">Home</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-semibold text-foreground hover:text-primary">About</Link>

            <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between w-full py-3 text-sm font-semibold text-foreground hover:text-primary">
              Services <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="pl-4 space-y-1">
                <Link to="/services" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-primary">All Services</Link>
                {services.map((s) => (
                  <Link key={s.path} to={s.path} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-foreground/70 hover:text-primary">{s.name}</Link>
                ))}
              </div>
            )}

            <button onClick={() => setLocationsOpen(!locationsOpen)} className="flex items-center justify-between w-full py-3 text-sm font-semibold text-foreground hover:text-primary">
              Locations <ChevronDown className={`w-4 h-4 transition-transform ${locationsOpen ? "rotate-180" : ""}`} />
            </button>
            {locationsOpen && (
              <div className="pl-4 space-y-1">
                {locations.map((l) => (
                  <Link key={l.path} to={l.path} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-foreground/70 hover:text-primary">{l.name}</Link>
                ))}
              </div>
            )}

            <Link to="/reviews" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-semibold text-foreground hover:text-primary">Reviews</Link>
            <Link to="/specials" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-semibold text-foreground hover:text-primary">Specials</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-semibold text-foreground hover:text-primary">Contact</Link>

            <div className="pt-4 border-t border-border space-y-3">
              <a href="tel:5125553847" className="flex items-center gap-2 text-foreground font-bold text-sm">
                <Phone className="w-4 h-4" /> (512) 555-3847
              </a>
              <Button variant="hero" className="w-full" asChild>
                <Link to="/specials" onClick={() => setMobileOpen(false)}>Claim Free Trial</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
