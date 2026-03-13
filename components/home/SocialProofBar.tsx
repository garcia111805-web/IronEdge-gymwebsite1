import { Users, Star, Calendar } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Members Transformed" },
  { icon: Star, value: "4.9★", label: "Google Rating" },
  { icon: Calendar, value: "5+", label: "Years in Austin" },
];

const SocialProofBar = () => {
  return (
    <section className="bg-primary/10 border-y border-primary/20">
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <stat.icon className="w-5 h-5 text-primary mb-2 hidden sm:block" />
              <span className="font-heading text-2xl sm:text-3xl text-foreground">{stat.value}</span>
              <span className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofBar;
