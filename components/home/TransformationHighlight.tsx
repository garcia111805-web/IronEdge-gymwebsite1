import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import transformationImage from "@/assets/transformation.png";

const highlights = [
  "Custom 12-week training program",
  "Nutrition plan + macro targets",
  "Weekly 1-on-1 check-ins",
  "Body composition tracking",
  "Guaranteed results or next round free",
];

const TransformationHighlight = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <p className="font-heading text-primary text-sm tracking-[0.2em] mb-3">FLAGSHIP PROGRAM</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-foreground mb-6 leading-[0.95]">
              12 Weeks to the Body You've Been Putting Off Building
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              A fully structured system combining strength training, nutrition coaching, weekly check-ins, and accountability to produce measurable results — guaranteed or your next round is free.
            </p>
            <ul className="space-y-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="hero" size="lg" asChild>
              <Link to="/services/body-transformation" className="inline-flex items-center gap-2">
                Apply for the Next Cohort <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Right - Stats Card with Image Background */}
          <div className="relative rounded-2xl overflow-hidden min-h-[500px] flex items-end border border-border">
            <img
              src={transformationImage}
              alt="Elite personal training coaching"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Smooth dark gradient fading up from the bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent/20" />

            {/* Stats directly on the image gradient */}
            <div className="relative z-10 w-full p-8 lg:p-12 text-center">
              <p className="font-heading text-7xl lg:text-8xl text-primary mb-1 text-shadow-sm leading-none drop-shadow-md">12</p>
              <p className="font-heading text-3xl tracking-widest text-foreground mb-8 text-shadow-sm">WEEKS</p>

              <div className="grid grid-cols-2 gap-4 text-center border-t border-border/40 pt-8 mt-2">
                <div>
                  <p className="font-heading text-4xl text-foreground">500+</p>
                  <p className="text-sm tracking-wide text-foreground/80 mt-1 uppercase font-semibold">Members<br />Transformed</p>
                </div>
                <div>
                  <p className="font-heading text-4xl text-foreground">$997</p>
                  <p className="text-sm tracking-wide text-foreground/80 mt-1 uppercase font-semibold">One-Time<br />Investment</p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-border/40">
                <p className="text-base text-foreground/90 uppercase tracking-widest font-semibold">Only <span className="text-primary font-bold">10 spots</span> per cohort</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationHighlight;
