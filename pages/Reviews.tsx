import PageLayout from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

const reviews = [
  { text: "Lost 34 lbs in 3 months. The coaches actually hold you accountable — this isn't your average gym.", name: "Tiffany R.", location: "Austin TX" },
  { text: "Best gym in Austin, hands down. The community here pushes you harder than any trainer I've ever had.", name: "Brandon K.", location: "Round Rock TX" },
  { text: "I've been a member for 2 years. The programming is legit and the coaches actually know what they're doing.", name: "Aaliyah S.", location: "Cedar Park TX" },
  { text: "Signed up for the 12-week program and hit a PR on deadlift I never thought I'd reach.", name: "James D.", location: "Pflugerville TX" },
  { text: "IronEdge doesn't feel like a gym — it feels like a team. Best decision I made for my health.", name: "Nicole M.", location: "Austin TX" },
  { text: "I tried 4 gyms in Austin before this one. Nothing compares.", name: "Derek F.", location: "Kyle TX" },
  { text: "My son does the youth program — his form and confidence have completely transformed.", name: "Rachel T.", location: "Cedar Park TX" },
  { text: "The nutrition coaching alone was worth the membership. Down 18 lbs in 6 weeks.", name: "Chris P.", location: "Austin TX" },
];

const Reviews = () => (
  <PageLayout
    title="Reviews | IronEdge Gym Austin TX"
    description="Real reviews from real IronEdge Gym members. See why we're rated 4.9 stars with 500+ transformations in Austin TX."
  >
    <section className="section-padding">
      <div className="container-custom">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground">Real Members. Real Results. <span className="text-primary">Real Reviews.</span></h1>
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="p-6 bg-card border border-border rounded">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic leading-relaxed">"{r.text}"</p>
              <p className="mt-4 text-sm font-semibold text-foreground">— {r.name}, <span className="text-muted-foreground font-normal">{r.location}</span></p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-card text-center">
      <div className="container-custom max-w-2xl">
        <h2 className="font-heading text-3xl text-foreground">Join the Members Getting Results</h2>
        <Button variant="hero" size="lg" className="mt-8" asChild>
          <Link to="/specials">Claim Free 7-Day Trial</Link>
        </Button>
      </div>
    </section>
  </PageLayout>
);

export default Reviews;
