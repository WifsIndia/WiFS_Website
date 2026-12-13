import { Heart, ShieldCheck, Car, TrendingUp, Bike, Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const partners: { name: string; icon: LucideIcon }[] = [
  { name: "Health Insurance", icon: Heart },
  { name: "Life Insurance", icon: ShieldCheck },
  { name: "General Insurance", icon: Car },
  { name: "Mutual Funds", icon: TrendingUp },
  { name: "Motor Insurance", icon: Bike },
  { name: "Home Loans", icon: Home },
];

const LogoCard = ({ name, icon: Icon }: { name: string; icon: LucideIcon }) => (
  <div className="flex-shrink-0 w-48 h-24 mx-6 rounded-xl border bg-card flex items-center justify-center transition-all duration-300 grayscale hover:grayscale-0 hover:shadow-lg hover:border-teal/30 group cursor-default">
    <div className="flex flex-col items-center text-center gap-1.5">
      <Icon className="w-7 h-7 text-muted-foreground group-hover:text-teal transition-colors" />
      <p className="text-xs font-semibold text-muted-foreground group-hover:text-primary transition-colors">{name}</p>
    </div>
  </div>
);

const PartnersSection = () => (
  <section id="partners" className="section-padding">
    <div className="container mx-auto px-4 lg:px-8 text-center mb-12">
      <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">Facilities</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">What we Provide</h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">Partnerships across various insurance companies and Mutual Funds.</p>
    </div>
    <div className="overflow-hidden">
      <div className="marquee-track">
        {[...partners, ...partners].map((p, i) => (
          <LogoCard key={`${p.name}-${i}`} {...p} />
        ))}
      </div>
    </div>
  </section>
);

export default PartnersSection;
