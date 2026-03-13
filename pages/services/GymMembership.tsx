import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";
import { Check } from "lucide-react";

const includes = ["24/5 facility access", "Free WiFi", "Locker rooms", "Turf area", "Free weights up to 200lbs", "Cardio equipment", "Squat racks"];

const GymMembership = () => (
  <PageLayout
    title="Gym Membership Austin TX | IronEdge Gym"
    description="Flexible gym memberships for serious athletes. Month-to-month, annual, and student rates. Full facility access in Austin TX."
  >
    <ServicePageHero
      title="Flexible Gym Memberships Built for People Who Are Serious About Results"
      description="Full facility access, premium equipment, and a community that pushes you to be better — every single day."
      ctaText="Claim Free 7-Day Trial"
      ctaLink="/specials"
    />
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Membership Options</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <PricingCard name="Month-to-Month" price="$79/mo" details="Full facility access, all equipment, locker rooms. No contract." />
          <PricingCard name="Annual Plan" price="$59/mo" details="Billed annually. Best value — priority class booking included." featured />
          <PricingCard name="Student Rate" price="$49/mo" details="Valid student ID required. Full access at the best price." />
        </div>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">What's Included</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {includes.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <Check className="w-5 h-5 text-primary shrink-0" />
              <span className="text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default GymMembership;
