import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image - hidden on small screens for performance */}
      <div className="absolute inset-0 hidden md:block">
        <img
          src={heroImage}
          alt="IronEdge Gym interior with heavy weights and squat racks"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 hero-scrim" />
      </div>
      {/* Mobile: solid dark gradient */}
      <div className="absolute inset-0 md:hidden bg-gradient-to-br from-background via-background to-card" />

      <div className="relative container-custom px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-4xl">
          <p className="font-heading text-primary text-xl sm:text-2xl tracking-[0.2em] mb-4 animate-fade-in-up">
            AUSTIN'S #1 RESULTS-DRIVEN GYM
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] font-heading text-foreground leading-[0.9] mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Stop Wasting Time at Gyms That Don't Work.
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mb-10 animate-fade-in-up font-body leading-relaxed" style={{ animationDelay: "0.2s" }}>
            Real coaching. Real accountability. Real results — in 12 weeks or less.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="lg" asChild>
              <Link to="/specials">Claim Your Free 7-Day Trial</Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/services/gym-membership">See Membership Options</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
