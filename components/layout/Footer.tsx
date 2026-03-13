import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand + NAP */}
          <div>
            <Link to="/" className="font-heading text-2xl text-foreground tracking-widest">
              IRON<span className="text-primary">EDGE</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Austin's most results-driven gym. Real coaching. Real accountability. Real results.
            </p>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-primary transition-colors">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                4820 Fitness Blvd, Austin, TX 78702
              </a>
              <a href="tel:5125553847" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                (512) 555-3847
              </a>
              <a href="mailto:marcus@ironedgegym.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                marcus@ironedgegym.com
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/services/gym-membership" className="hover:text-primary transition-colors">Gym Membership</Link></li>
              <li><Link to="/services/personal-training" className="hover:text-primary transition-colors">Personal Training</Link></li>
              <li><Link to="/services/small-group-training" className="hover:text-primary transition-colors">Small Group Training</Link></li>
              <li><Link to="/services/body-transformation" className="hover:text-primary transition-colors">12-Week Transformation</Link></li>
              <li><Link to="/services/strength-conditioning" className="hover:text-primary transition-colors">Strength & Conditioning</Link></li>
              <li><Link to="/services/nutrition-coaching" className="hover:text-primary transition-colors">Nutrition Coaching</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/reviews" className="hover:text-primary transition-colors">Reviews</Link></li>
              <li><Link to="/specials" className="hover:text-primary transition-colors">Specials</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/services/online-training" className="hover:text-primary transition-colors">Online Training</Link></li>
              <li><Link to="/services/corporate-wellness" className="hover:text-primary transition-colors">Corporate Wellness</Link></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-lg text-foreground mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between"><span>Mon – Fri</span><span>5AM – 10PM</span></li>
              <li className="flex justify-between"><span>Saturday</span><span>7AM – 8PM</span></li>
              <li className="flex justify-between"><span>Sunday</span><span>8AM – 6PM</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} IronEdge Gym. All rights reserved. | 4820 Fitness Blvd, Austin, TX 78702 | (512) 555-3847</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
