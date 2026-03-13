import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";

const schedule = [
  { days: "Mon / Wed / Fri", times: "6AM, 12PM, 6PM" },
  { days: "Tue / Thu", times: "7AM, 5PM, 7PM" },
];

const SmallGroupTraining = () => (
  <PageLayout
    title="Small Group Training Austin TX | IronEdge Gym"
    description="Groups of 4–6 coached like personal training at a fraction of the cost. Reserve your spot at IronEdge Gym Austin."
  >
    <ServicePageHero
      title="Train Like an Athlete. Pay Like a Member."
      description="Groups of 4–6 athletes, coached like a personal training session at a fraction of the cost. Same programming quality, more energy."
      ctaText="Reserve Your Spot"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Pricing</h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
          <PricingCard name="2x Per Week" price="$149/mo" details="Monday/Wednesday or Tuesday/Thursday sessions." />
          <PricingCard name="3x Per Week" price="$199/mo" details="Three sessions per week for maximum progress." featured />
        </div>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">Class Schedule</h2>
        <div className="space-y-4">
          {schedule.map((s) => (
            <div key={s.days} className="flex items-center justify-between p-4 bg-card border border-border rounded">
              <span className="font-semibold text-foreground">{s.days}</span>
              <span className="text-muted-foreground">{s.times}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default SmallGroupTraining;
