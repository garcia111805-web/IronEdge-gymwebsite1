import { Star } from "lucide-react";

const testimonials = [
  { text: "Lost 34 lbs in 3 months. The coaches actually hold you accountable — this isn't your average gym.", name: "Tiffany R.", location: "Austin, TX" },
  { text: "Best gym in Austin, hands down. The community here pushes you harder than any trainer I've ever had.", name: "Brandon K.", location: "Round Rock, TX" },
  { text: "I've been a member for 2 years. The programming is legit and the coaches actually know what they're doing.", name: "Aaliyah S.", location: "Cedar Park, TX" },
  { text: "Signed up for the 12-week program and hit a PR on deadlift I never thought I'd reach.", name: "James D.", location: "Pflugerville, TX" },
  { text: "IronEdge doesn't feel like a gym — it feels like a team. Best decision I made for my health.", name: "Nicole M.", location: "Austin, TX" },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-foreground mb-4">
            Real Members. Real <span className="text-primary">Results.</span>
          </h2>
          <p className="text-muted-foreground">Don't take our word for it — hear from the people who train here every day.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className={`bg-background border border-border rounded-lg p-6 ${i >= 3 ? "hidden lg:block" : ""} ${i >= 4 ? "lg:hidden xl:block" : ""}`}>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-foreground/90 leading-relaxed mb-4">"{t.text}"</p>
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
