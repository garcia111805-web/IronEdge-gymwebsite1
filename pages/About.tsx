import PageLayout from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Star, Calendar, Trophy } from "lucide-react";
import marcusImage from "@/assets/marcus.png";
import sarahImage from "@/assets/sarah.png";
import derekImage from "@/assets/derek.png";

const stats = [
  { icon: Users, label: "Members Transformed", value: "500+" },
  { icon: Calendar, label: "Years Open", value: "5" },
  { icon: Star, label: "Google Rating", value: "4.9★" },
  { icon: Trophy, label: "Avg Transformation", value: "12 Weeks" },
];

const coaches = [
  { name: "Marcus Cole", role: "Founder & Head Coach", bio: "Former collegiate athlete and certified strength coach with 15+ years of experience.", image: marcusImage },
  { name: "Sarah Mitchell", role: "Lead Personal Trainer", bio: "NASM-CPT, specializing in body recomposition and women's strength training.", image: sarahImage },
  { name: "Derek Ramirez", role: "S&C Coach", bio: "CSCS-certified, former D1 strength coach with 8 years of athletic performance training.", image: derekImage },
];

const About = () => (
  <PageLayout
    title="About IronEdge Gym Austin TX | Our Story & Coaches"
    description="IronEdge Gym was built by Marcus Cole to create Austin's most results-driven training facility. Meet our coaches and learn our mission."
  >
    {/* Founder Story */}
    <section className="section-padding">
      <div className="container-custom max-w-4xl">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground">Built Different. <span className="text-primary">On Purpose.</span></h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          IronEdge Gym was built by Marcus Cole, a former collegiate athlete and certified strength coach who spent 10 years training out of commercial gyms before deciding to build something better. Opened in 2019, IronEdge has helped over 500 Austin locals lose fat, build muscle, and actually stick to their fitness goals.
        </p>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          We're not a big-box gym with broken machines and zero accountability. We're a serious training facility with expert coaches, a tight-knit community, and a proven system that gets results. Whether you're stepping into a gym for the first time or training for your next powerlifting meet — IronEdge is built for you.
        </p>
      </div>
    </section>

    {/* Mission */}
    <section className="section-padding bg-card">
      <div className="container-custom text-center max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground">Our Mission</h2>
        <p className="mt-6 text-xl text-muted-foreground leading-relaxed italic">
          "We exist to help everyday people achieve extraordinary physical results through expert coaching and real accountability."
        </p>
      </div>
    </section>

    {/* Stats */}
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center p-6 bg-card rounded border border-border">
              <s.icon className="w-8 h-8 text-primary mx-auto" />
              <p className="mt-3 font-heading text-3xl text-foreground">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Coaches */}
    <section className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="font-heading text-3xl text-foreground text-center mb-12">Meet The Coaches</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {coaches.map((c) => (
            <div key={c.name} className="bg-background rounded border border-border overflow-hidden">
              <div className="aspect-[3/4] w-full relative">
                <img src={c.image} alt={c.name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl text-foreground text-center">{c.name}</h3>
                <p className="text-primary text-sm text-center mt-1">{c.role}</p>
                <p className="mt-3 text-sm text-muted-foreground text-center leading-relaxed">{c.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding">
      <div className="container-custom text-center">
        <h2 className="font-heading text-3xl text-foreground mb-10">Core Values</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {["Accountability", "Expertise", "Community", "Results"].map((v) => (
            <div key={v} className="p-6 border border-border rounded">
              <p className="font-heading text-xl text-primary">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding bg-card text-center">
      <div className="container-custom max-w-2xl">
        <h2 className="font-heading text-3xl text-foreground">Ready to Train With Us?</h2>
        <p className="mt-4 text-muted-foreground">Start your free 7-day trial and experience the IronEdge difference.</p>
        <Button variant="hero" size="lg" className="mt-8" asChild>
          <Link to="/specials">Start Your Free 7-Day Trial</Link>
        </Button>
      </div>
    </section>
  </PageLayout>
);

export default About;
