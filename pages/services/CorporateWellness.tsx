import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";

const CorporateWellness = () => (
  <PageLayout
    title="Corporate Wellness Packages Austin TX | IronEdge Gym"
    description="Group memberships, on-site workshops, and wellness programs for Austin businesses. Teams of 5 or more."
  >
    <ServicePageHero
      title="Invest in Your Team's Health. Watch Productivity Follow."
      description="IronEdge partners with Austin businesses to provide group memberships, on-site fitness workshops, and wellness programming for teams of 5 or more."
      ctaText="Request a Corporate Quote"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Packages</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <PricingCard name="Team Membership Block" price="$599/mo" details="10 employee memberships with full facility access." />
          <PricingCard name="Monthly Workshop" price="$349/session" details="On-site wellness workshop for your team." featured />
          <PricingCard name="Full Program" price="Custom" details="Complete corporate wellness program. Contact us for pricing." />
        </div>
      </div>
    </section>
  </PageLayout>
);

export default CorporateWellness;
