import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";
import { Check } from "lucide-react";

const includes = ["Full facility access", "Class attendance", "Locker room"];

const DayPasses = () => (
  <PageLayout
    title="Drop-In Day Passes Austin TX | IronEdge Gym"
    description="Single day passes and multi-packs for visitors. Full facility access and class attendance at IronEdge Gym Austin."
  >
    <ServicePageHero
      title="Just Need One Great Workout? We've Got You."
      description="Visiting Austin or not ready to commit? Drop in for a single session and experience what IronEdge is about."
      ctaText="Buy a Day Pass"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Day Pass Options</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <PricingCard name="Single Day Pass" price="$20" details="One full day of access." />
          <PricingCard name="5-Pack" price="$85" details="Save $15. Use anytime within 60 days." featured />
          <PricingCard name="10-Pack" price="$150" details="Save $50. Use anytime within 90 days." />
        </div>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">Every Pass Includes</h2>
        <div className="space-y-4">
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

export default DayPasses;
