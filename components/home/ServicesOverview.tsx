import { Link } from "react-router-dom";
import { Dumbbell, Users, Flame, Trophy, HeartPulse } from "lucide-react";

const services = [
  { icon: Dumbbell, name: "Gym Membership", desc: "Full facility access with flexible plans", path: "/services/gym-membership" },
  { icon: Users, name: "1-on-1 Personal Training", desc: "Custom coaching, zero guesswork", path: "/services/personal-training" },
  { icon: HeartPulse, name: "Small Group Training", desc: "Athlete-level coaching, member pricing", path: "/services/small-group-training" },
  { icon: Flame, name: "12-Week Transformation", desc: "Our flagship body recomposition program", path: "/services/body-transformation" },
  { icon: Trophy, name: "Strength & Conditioning", desc: "Class-based strength that actually works", path: "/services/strength-conditioning" },
];

const ServicesOverview = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-foreground mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From monthly memberships to full body transformation programs — we have the service that fits your goals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map((service) => (
            <Link
              key={service.path}
              to={service.path}
              className="group bg-background border border-border rounded-lg p-6 hover:border-primary/50 hover:bg-accent transition-all"
            >
              <service.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-base text-foreground mb-2">{service.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{service.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
