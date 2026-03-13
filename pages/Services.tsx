import PageLayout from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const services = [
  { name: "Gym Membership", path: "/services/gym-membership", desc: "Full facility access with flexible membership options." },
  { name: "1-on-1 Personal Training", path: "/services/personal-training", desc: "Custom programming and direct coach access." },
  { name: "Small Group Training", path: "/services/small-group-training", desc: "Groups of 4–6 with personal training quality." },
  { name: "12-Week Body Transformation", path: "/services/body-transformation", desc: "Our flagship results-guaranteed program." },
  { name: "Strength & Conditioning", path: "/services/strength-conditioning", desc: "Coach-programmed classes that build real strength." },
];

const Services = () => (
  <PageLayout
    title="Gym Services Austin TX | IronEdge Gym"
    description="Explore IronEdge Gym's full range of services including personal training, group classes, body transformation programs, and more in Austin TX."
  >
    <section className="section-padding">
      <div className="container-custom">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground">Our <span className="text-primary">Services</span></h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">Everything you need to build the body you want — backed by expert coaching and proven systems.</p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link key={s.path} to={s.path} className="group p-6 bg-card border border-border rounded hover:border-primary transition-colors">
              <h3 className="font-heading text-xl text-foreground group-hover:text-primary transition-colors">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary font-semibold">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-card text-center">
      <div className="container-custom max-w-2xl">
        <h2 className="font-heading text-3xl text-foreground">Not Sure Where to Start?</h2>
        <p className="mt-4 text-muted-foreground">Claim your free 7-day trial and we'll help you find the perfect program.</p>
        <Button variant="hero" size="lg" className="mt-8" asChild>
          <Link to="/specials">Claim Free 7-Day Trial</Link>
        </Button>
      </div>
    </section>
  </PageLayout>
);

export default Services;
