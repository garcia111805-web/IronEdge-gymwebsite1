import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";

const details = [
  { label: "Ages", value: "14–17" },
  { label: "Sessions", value: "Tue/Thu 4PM–5:30PM + Saturday 10AM–11:30AM" },
  { label: "Max Group Size", value: "8 athletes" },
  { label: "Requirement", value: "Parental intake form required" },
];

const YouthTraining = () => (
  <PageLayout
    title="Youth Athletic Training Austin TX | IronEdge Gym"
    description="Ages 14–17 strength and conditioning program. Proper movement mechanics, strength fundamentals, and sport-specific conditioning."
  >
    <ServicePageHero
      title="Build the Athletic Foundation That Changes Everything"
      description="IronEdge's youth program teaches young athletes proper movement mechanics, strength fundamentals, and sport-specific conditioning — in a safe, coach-supervised environment."
      ctaText="Enroll Your Athlete"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">Program Details</h2>
        <div className="space-y-4">
          {details.map((d) => (
            <div key={d.label} className="flex items-center justify-between p-4 bg-background border border-border rounded">
              <span className="font-semibold text-foreground">{d.label}</span>
              <span className="text-muted-foreground">{d.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Pricing</h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
          <PricingCard name="2x Per Week" price="$179/mo" details="Tuesday/Thursday sessions." />
          <PricingCard name="3x Per Week" price="$229/mo" details="Tuesday/Thursday + Saturday sessions." featured />
        </div>
      </div>
    </section>
  </PageLayout>
);

export default YouthTraining;
