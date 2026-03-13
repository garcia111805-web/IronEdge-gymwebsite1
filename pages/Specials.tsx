import PageLayout from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Specials = () => (
  <PageLayout
    title="Specials & Offers | IronEdge Gym Austin TX"
    description="Limited-time offers for new IronEdge members. Free 7-day trial, 12-week transformation program, and founding member rates."
  >
    <section className="section-padding">
      <div className="container-custom max-w-4xl">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground">Limited-Time Offers for New <span className="text-primary">IronEdge Members</span></h1>

        <div className="mt-12 space-y-8">
          {/* Offer 1 */}
          <div className="p-8 bg-card border border-border rounded">
            <h2 className="font-heading text-2xl text-foreground">Free 7-Day Trial Pass</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Try the gym for a full week. Attend any class, use all equipment, train with a coach. Zero commitment. Zero credit card required.
            </p>
            <Button variant="hero" className="mt-6" asChild>
              <Link to="/contact">Claim Free Trial</Link>
            </Button>
          </div>

          {/* Offer 2 */}
          <div className="p-8 bg-card border border-primary rounded red-glow">
            <h2 className="font-heading text-2xl text-foreground">12-Week Transformation Kickoff</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Full 12-week body transformation system. Custom training + nutrition + weekly check-ins. Only 10 spots per cohort. Next cohort starts the first Monday of next month.
            </p>
            <p className="mt-4 font-heading text-xl text-primary">Investment: $997 | Spots Remaining: 10</p>
            <Button variant="hero" className="mt-6" asChild>
              <Link to="/contact">Apply Now</Link>
            </Button>
          </div>

          {/* Offer 3 */}
          <div className="p-8 bg-card border border-border rounded">
            <h2 className="font-heading text-2xl text-foreground">Founding Member Rate — $49/Month</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Lock in $49/month forever — never pay full price again. Only available until the end of this month. Regular price: $79/month.
            </p>
            <Button variant="hero" className="mt-6" asChild>
              <Link to="/contact">Lock In My Rate</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Specials;
