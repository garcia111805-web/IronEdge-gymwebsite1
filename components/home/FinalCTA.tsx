import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const FinalCTA = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="bg-gradient-to-br from-primary/20 via-background to-primary/10 border border-primary/30 rounded-lg p-10 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-foreground mb-4">
            Your First Week Is <span className="text-primary">On Us</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            No credit card. No commitment. Just show up, train hard, and see why 500+ Austin locals chose IronEdge as their home gym.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/specials">Claim Your Free 7-Day Trial</Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="tel:5125553847">Call (512) 555-3847</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
