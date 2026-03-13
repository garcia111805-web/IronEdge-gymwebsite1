import PageLayout from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Star } from "lucide-react";

interface LocationPageProps {
  city: string;
  state?: string;
  driveTime: string;
  highway: string;
  benefit: string;
  isRemote?: boolean;
}

const testimonials = [
  { text: "Best gym decision I ever made — worth the drive.", rating: 5 },
  { text: "The coaching here is leagues above anything in my area.", rating: 5 },
];

const LocationPage = ({ city, state = "TX", driveTime, highway, benefit, isRemote }: LocationPageProps) => {
  const fullCity = `${city}, ${state}`;
  const title = isRemote
    ? "IronEdge Online Training | Train From Anywhere"
    : `Gym Near ${fullCity} | IronEdge Gym Austin`;
  const description = isRemote
    ? "Get IronEdge programming delivered anywhere in the world. Online training with real coaching."
    : `${fullCity} residents train at IronEdge Gym Austin — just ${driveTime} away. Expert coaching and proven results.`;

  return (
    <PageLayout title={title} description={description}>
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground">
            {isRemote ? (
              <>IronEdge Training. <span className="text-primary">Anywhere.</span></>
            ) : (
              <>The Best Gym Near {city} Just Got <span className="text-primary">Closer to You</span></>
            )}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            {isRemote
              ? "Can't train in Austin? Our online programs deliver the same expert coaching, proven programming, and accountability — wherever you are."
              : `Residents of ${fullCity} looking for serious strength training, personal coaching, or a body transformation program trust IronEdge Gym — just ${driveTime} from ${city} center via ${highway}. Our members from ${city} consistently report ${benefit}.`}
          </p>
          <div className="mt-8">
            <Button variant="hero" size="lg" asChild>
              <Link to="/specials">{isRemote ? "Start Online Training" : "Claim Free 7-Day Trial"}</Link>
            </Button>
          </div>
        </div>
      </section>

      {!isRemote && (
        <section className="section-padding bg-card">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-10">
              <div>
                <h2 className="font-heading text-3xl text-foreground mb-6">Getting Here From {city}</h2>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>4820 Fitness Blvd, Austin, TX 78702</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <a href="tel:5125553847" className="hover:text-primary transition-colors">(512) 555-3847</a>
                  </div>
                  <p>Approximately {driveTime} via {highway}. Free parking available.</p>
                </div>
              </div>
              <div className="bg-muted rounded h-64 flex items-center justify-center text-muted-foreground text-sm">
                Google Map Embed Placeholder
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <h2 className="font-heading text-3xl text-foreground mb-8">
            {isRemote ? "What Our Remote Members Say" : `What ${city} Members Say`}
          </h2>
          <div className="space-y-6">
            {testimonials.map((t, i) => (
              <div key={i} className="p-6 bg-card border border-border rounded">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">"{t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default LocationPage;
