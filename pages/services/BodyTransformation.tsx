import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import { Check } from "lucide-react";

const included = [
  "Custom 12-week training program",
  "Nutrition plan + macro targets",
  "Weekly 1-on-1 check-in (in-person or virtual)",
  "Body composition tracking (bi-weekly)",
  "Private member group access",
  "Final transformation assessment",
];

const BodyTransformation = () => (
  <PageLayout
    title="12-Week Body Transformation Program Austin | IronEdge Gym"
    description="IronEdge's flagship 12-week body transformation. Custom training, nutrition coaching, and weekly check-ins. Guaranteed results or your next round is free."
  >
    <ServicePageHero
      title="12 Weeks to the Body You've Been Putting Off Building"
      description="A fully structured 12-week system combining strength training, nutrition coaching, weekly check-ins, and accountability to produce measurable results — guaranteed or your next round is free."
      ctaText="Apply for the Next Cohort"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">What's Included</h2>
        <div className="space-y-4">
          {included.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <Check className="w-5 h-5 text-primary shrink-0" />
              <span className="text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-10 p-6 border border-primary rounded bg-primary/5 red-glow">
          <p className="font-heading text-2xl text-foreground">Investment: <span className="text-primary">$997</span> one-time</p>
          <p className="mt-2 text-muted-foreground">Only 10 spots per cohort. Results guaranteed or your next round is free.</p>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default BodyTransformation;
