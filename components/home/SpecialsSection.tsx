import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap, Flame } from "lucide-react";

const SpecialsSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-foreground mb-4">
            Limited-Time <span className="text-primary">Offers</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Free Trial */}
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-2xl text-foreground mb-3">Free 7-Day Trial Pass</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Try the gym for a full week. Attend any class, use all equipment, train with a coach. Zero commitment. Zero credit card required.
            </p>
            <Button variant="hero" asChild>
              <Link to="/specials">Claim Free Trial</Link>
            </Button>
          </div>

          {/* Founding Member */}
          <div className="bg-card border border-primary/30 rounded-lg p-8 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <span className="bg-primary text-primary-foreground text-xs font-heading tracking-wider px-3 py-1 rounded">LIMITED</span>
            </div>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <Flame className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-2xl text-foreground mb-3">Founding Member Rate</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Lock in <span className="text-primary font-bold">$49/month</span> forever — never pay full price again.
            </p>
            <p className="text-xs text-muted-foreground mb-6">Regular price: $79/month. Available until end of this month.</p>
            <Button variant="hero" asChild>
              <Link to="/specials">Lock In My Rate</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialsSection;
