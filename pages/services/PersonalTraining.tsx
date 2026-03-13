import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";
import { Check } from "lucide-react";

const includes = ["Custom training program", "Nutrition guidelines", "Weekly check-in", "Form coaching"];

const PersonalTraining = () => (
  <PageLayout
    title="1-on-1 Personal Training in Austin TX | IronEdge Gym"
    description="Work directly with a certified IronEdge coach. Custom programs, weekly check-ins, and real results. Book a free intro session."
  >
    <ServicePageHero
      title="One Coach. One Plan. Zero Guesswork."
      description="Work directly with a certified IronEdge coach who builds your program from scratch, tracks your progress weekly, and adjusts based on real results — not a template."
      ctaText="Book a Free Intro Session"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Training Packages</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <PricingCard name="4 Sessions/Month" price="$249" details="One session per week. Perfect for guided programming." />
          <PricingCard name="8 Sessions/Month" price="$449" details="Two sessions per week. Accelerated results." featured />
          <PricingCard name="12 Sessions/Month" price="$599" details="Three sessions per week. Maximum accountability." />
        </div>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">Every Package Includes</h2>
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

export default PersonalTraining;
