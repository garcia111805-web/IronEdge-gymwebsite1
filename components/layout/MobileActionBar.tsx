import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

const MobileActionBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-background/95 backdrop-blur-sm border-t border-border">
      <div className="flex">
        <a
          href="tel:5125553847"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-foreground border-r border-border active:bg-accent transition-colors"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
        <Link
          to="/specials"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-heading tracking-wider uppercase bg-primary text-primary-foreground active:bg-primary/90 transition-colors"
        >
          Claim Free Trial
        </Link>
      </div>
    </div>
  );
};

export default MobileActionBar;
