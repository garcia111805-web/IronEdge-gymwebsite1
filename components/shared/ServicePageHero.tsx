import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface ServicePageHeroProps {
  title: string;
  description: string;
  ctaText: string;
  ctaLink?: string;
}

const ServicePageHero = ({ title, description, ctaText, ctaLink = "/contact" }: ServicePageHeroProps) => (
  <section className="section-padding">
    <div className="container-custom max-w-4xl">
      <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">{title}</h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">{description}</p>
      <div className="mt-8">
        <Button variant="hero" size="lg" asChild>
          <Link to={ctaLink}>{ctaText}</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default ServicePageHero;
