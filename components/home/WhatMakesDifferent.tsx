import { Award, Target, Users } from "lucide-react";

const pillars = [
  {
    icon: Award,
    title: "Expert Coaches",
    description: "Every coach is certified, experienced, and invested in your results. No clipboard holders — real athletes who coach with precision.",
  },
  {
    icon: Target,
    title: "Proven Programming",
    description: "Periodized strength programs designed to produce measurable results every single week. Not random workouts — a system.",
  },
  {
    icon: Users,
    title: "Tight Community",
    description: "A gym full of people who push each other. No egos, no judgment — just a shared commitment to getting better every day.",
  },
];

const WhatMakesDifferent = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-foreground mb-4">
            What Makes Iron<span className="text-primary">Edge</span> Different
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're not a big-box gym with broken machines and zero accountability. We're a serious training facility built for people who want real results.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <pillar.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl text-foreground mb-3">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatMakesDifferent;
