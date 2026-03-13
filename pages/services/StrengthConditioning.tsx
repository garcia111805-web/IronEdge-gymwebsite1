import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";

const schedule = [
  { days: "Mon / Wed / Fri", times: "5:30AM, 12PM, 6PM" },
  { days: "Tue / Thu / Sat", times: "7AM, 10AM, 5PM" },
  { days: "Sunday", times: "9AM Open Class" },
];

const StrengthConditioning = () => (
  <PageLayout
    title="Strength & Conditioning Classes Austin TX | IronEdge Gym"
    description="Coach-programmed S&C classes using periodization principles. Included with all memberships. Drop-in available at $20/class."
  >
    <ServicePageHero
      title="Class-Based Training That Actually Builds Strength"
      description="Not a cardio class. Not a bootcamp. IronEdge S&C classes are programmed by certified coaches using periodization principles — so you get stronger every single week."
      ctaText="Try a Free Class This Week"
      ctaLink="/specials"
    />
    <section className="section-padding bg-card">
      <div className="container-custom max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-8">Class Schedule</h2>
        <div className="space-y-4">
          {schedule.map((s) => (
            <div key={s.days} className="flex items-center justify-between p-4 bg-background border border-border rounded">
              <span className="font-semibold text-foreground">{s.days}</span>
              <span className="text-muted-foreground">{s.times}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 p-4 border border-border rounded">
          <p className="text-muted-foreground"><span className="text-foreground font-semibold">Included with:</span> All membership tiers</p>
          <p className="text-muted-foreground mt-2"><span className="text-foreground font-semibold">Drop-in rate:</span> $20/class</p>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default StrengthConditioning;
