import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";
import { Check } from "lucide-react";

const includes = ["Custom macro targets", "Weekly food log review", "Supplement guidance", "Grocery list template"];

const NutritionCoaching = () => (
  <PageLayout
    title="Nutrition Coaching Austin TX | IronEdge Gym"
    description="Expert nutrition coaching with custom macro plans and weekly reviews. Add-on or standalone options available at IronEdge Gym Austin."
  >
    <ServicePageHero
      title="Train Hard. Eat Right. Finally See the Results."
      description="IronEdge coaches create real-food macro plans — no supplements required, no starvation diets."
      ctaText="Start Eating for Your Goals"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Options</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <PricingCard name="Add-On" price="$99/mo" details="Add to existing membership or training plan." />
          <PricingCard name="Standalone" price="$149/mo" details="Full nutrition coaching without a gym membership." featured />
          <PricingCard name="One-Time Audit" price="$79" details="Single comprehensive nutrition assessment." />
        </div>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">Every Plan Includes</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {includes.map((i) => (
            <div key={i} className="flex items-center gap-3">
              <Check className="w-5 h-5 text-primary shrink-0" />
              <span className="text-muted-foreground">{i}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default NutritionCoaching;
