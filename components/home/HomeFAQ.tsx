import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "What makes IronEdge different from other gyms in Austin?",
    a: "We're not a big-box gym. IronEdge is a coaching-driven facility with certified strength coaches, periodized programming, and a tight-knit community that holds you accountable. Every member gets a system — not just a membership card.",
  },
  {
    q: "Do I need to be in shape to start?",
    a: "Absolutely not. We train everyone from first-timers to competitive powerlifters. Our coaches scale every program to your current level and progress you safely from day one.",
  },
  {
    q: "What does the free 7-day trial include?",
    a: "Full facility access, any group class on the schedule, and a complimentary intro session with a coach. No credit card required. No strings attached.",
  },
  {
    q: "How is the 12-Week Transformation Program different from regular training?",
    a: "It's a fully structured system — custom training, nutrition coaching, weekly check-ins, and body composition tracking. It's designed to produce measurable results in 12 weeks, guaranteed.",
  },
  {
    q: "What are your hours?",
    a: "Monday–Friday: 5AM–10PM | Saturday: 7AM–8PM | Sunday: 8AM–6PM. Our facility is accessible 24/5 for members on annual plans.",
  },
];

const HomeFAQ = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-foreground mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-background border border-border rounded-lg px-6">
                <AccordionTrigger className="text-sm font-semibold text-foreground hover:text-primary text-left py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;
