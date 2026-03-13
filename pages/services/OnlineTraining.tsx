import PageLayout from "@/components/layout/PageLayout";
import ServicePageHero from "@/components/shared/ServicePageHero";
import PricingCard from "@/components/shared/PricingCard";

const OnlineTraining = () => (
  <PageLayout
    title="Online Training Program | IronEdge Gym Austin TX"
    description="Get IronEdge programming delivered anywhere. Self-guided, coached, and elite remote plans available."
  >
    <ServicePageHero
      title="IronEdge Programming. Train Anywhere in the World."
      description="Can't make it to Austin? Get the same IronEdge programming delivered to your app — with video coaching, weekly check-ins, and direct coach access."
      ctaText="Start Your Online Program"
      ctaLink="/contact"
    />
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground mb-8">Plans</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <PricingCard name="Self-Guided" price="$49/mo" details="Programming only. Follow the plan at your own pace." />
          <PricingCard name="Coached Online" price="$149/mo" details="Weekly check-ins + form review videos included." featured />
          <PricingCard name="Elite Remote" price="$299/mo" details="Mirrors the 1-on-1 in-person experience remotely." />
        </div>
      </div>
    </section>
  </PageLayout>
);

export default OnlineTraining;
