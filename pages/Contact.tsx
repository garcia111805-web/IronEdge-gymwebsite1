import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const serviceOptions = [
  "Gym Membership",
  "1-on-1 Personal Training",
  "Small Group Training",
  "12-Week Transformation",
  "Strength & Conditioning",
  "Nutrition Coaching",
  "Online Training",
  "Corporate Wellness",
  "Day Pass",
  "Youth Training",
  "Other",
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      await fetch("[WEBHOOK_URL_HERE]", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      // silently handle — webhook URL is a placeholder
    }
    setSubmitted(true);
  };

  return (
    <PageLayout
      title="Contact IronEdge Gym Austin TX | Get Started"
      description="Ready to start training? Contact IronEdge Gym in Austin TX. Call (512) 555-3847 or fill out our form."
    >
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h1 className="font-heading text-4xl sm:text-5xl text-foreground">Ready to Start? <span className="text-primary">Let's Talk.</span></h1>

              {submitted ? (
                <div className="mt-8 p-8 bg-card border border-primary rounded">
                  <h2 className="font-heading text-2xl text-primary">Message Sent!</h2>
                  <p className="mt-3 text-muted-foreground">We'll get back to you within 24 hours. For immediate assistance, call us directly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <input name="name" required placeholder="Full Name" className="w-full p-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors" />
                  <input name="phone" required type="tel" placeholder="Phone Number" className="w-full p-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors" />
                  <input name="email" required type="email" placeholder="Email Address" className="w-full p-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors" />
                  <select name="service" required className="w-full p-3 bg-card border border-border rounded text-foreground focus:border-primary focus:outline-none transition-colors">
                    <option value="" className="text-muted-foreground">Which service are you interested in?</option>
                    {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <input name="source" placeholder="How did you hear about us?" className="w-full p-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors" />
                  <textarea name="message" rows={4} placeholder="Message (optional)" className="w-full p-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-none" />
                  <Button variant="hero" size="lg" type="submit" className="w-full">Send My Message</Button>
                </form>
              )}
            </div>

            <div className="space-y-8">
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Address</p>
                    <p className="text-muted-foreground">4820 Fitness Blvd, Austin, TX 78702</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <a href="tel:5125553847" className="text-muted-foreground hover:text-primary transition-colors">(512) 555-3847</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <a href="mailto:marcus@ironedgegym.com" className="text-muted-foreground hover:text-primary transition-colors">marcus@ironedgegym.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Hours</p>
                    <p className="text-muted-foreground">Mon–Fri 5AM–10PM</p>
                    <p className="text-muted-foreground">Sat 7AM–8PM</p>
                    <p className="text-muted-foreground">Sun 8AM–6PM</p>
                  </div>
                </div>
              </div>

              <div className="bg-muted rounded h-64 flex items-center justify-center text-muted-foreground text-sm">
                Google Map Embed Placeholder
              </div>

              <Button variant="heroOutline" size="lg" className="w-full" asChild>
                <a href="tel:5125553847">Call (512) 555-3847</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
