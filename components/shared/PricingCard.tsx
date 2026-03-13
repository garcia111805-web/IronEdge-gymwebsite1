interface PricingCardProps {
  name: string;
  price: string;
  details: string;
  featured?: boolean;
}

const PricingCard = ({ name, price, details, featured }: PricingCardProps) => (
  <div className={`p-6 rounded border ${featured ? "border-primary bg-primary/5 red-glow" : "border-border bg-card"}`}>
    <h3 className="font-heading text-xl text-foreground">{name}</h3>
    <p className="mt-2 font-heading text-3xl text-primary">{price}</p>
    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{details}</p>
  </div>
);

export default PricingCard;
