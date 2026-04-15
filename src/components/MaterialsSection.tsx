import { Flame, Sparkles, Droplet, Waves, Leaf, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const chemicals = [
  {
    icon: Flame,
    iconColor: "text-danger",
    iconBg: "bg-danger/10",
    name: "Ethanol (C₂H₅OH)",
    concentration: "80% v/v",
    desc: "Primary antimicrobial agent that denatures bacterial and viral proteins. Works through rapid cell membrane disruption and protein coagulation. Effective against broad spectrum of microorganisms including enveloped and non-enveloped viruses.",
    badge: "Highly flammable - Store at 15-25°C",
    badgeType: "danger" as const,
    property: "Chemical Property: Volatile organic compound, miscible with water",
  },
  {
    icon: Sparkles,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    name: "Hydrogen Peroxide (H₂O₂)",
    concentration: "0.125% v/v",
    desc: "Powerful oxidizing agent that kills bacterial spores and vegetative cells. Breaks down into water and oxygen, leaving no toxic residue. Ensures sterilization and product purity per WHO specifications.",
    badge: "Safe decomposition products (H₂O + O₂)",
    badgeType: "success" as const,
    property: "Mechanism: Generates reactive oxygen species for pathogen elimination",
  },
  {
    icon: Droplet,
    iconColor: "text-success",
    iconBg: "bg-success/10",
    name: "Glycerol (C₃H₈O₃)",
    concentration: "1.45% w/v",
    desc: "Humectant and emollient that prevents skin drying and irritation. Retains moisture on skin surface, improving product feel and reducing dermatitis. Increases product viscosity for better application and coverage. Dermatologically tested for safety.",
    badge: "Dermatologically tested and approved",
    badgeType: "success" as const,
    property: "Benefit: Maintains skin barrier function and prevents over-drying",
  },
  {
    icon: Waves,
    iconColor: "text-accent",
    iconBg: "bg-accent/10",
    name: "Distilled Water (H₂O)",
    concentration: "~18% v/v",
    desc: "High-purity solvent that dissolves active ingredients uniformly. Distilled to remove minerals and contaminants that could compromise product stability. Acts as delivery medium for all active and secondary ingredients.",
    badge: "Meets pharmaceutical-grade specifications",
    badgeType: "success" as const,
    property: "Purity Standard: Conductivity <5 µS/cm, pH 5.5-6.5",
  },
];

const additives = [
  { icon: Droplet, name: "Lavender Oil", desc: "Natural antimicrobial properties, pleasant scent, calming effect" },
  { icon: ShieldCheck, name: "Vitamin E (Tocopherol)", desc: "Antioxidant protection, skin conditioning, extended shelf life" },
  { icon: Leaf, name: "Aloe Vera Extract", desc: "Soothing, moisturizing, anti-inflammatory properties" },
];

const badgeStyles = {
  danger: "bg-danger/10 text-danger",
  success: "bg-success/10 text-success",
};

export default function MaterialsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="materials" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Premium <span className="gradient-text">Chemical Ingredients</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Each component is precisely selected for optimal performance and safety. Here's what makes our formulation work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {chemicals.map((c, i) => (
            <div
              key={c.name}
              className={`p-6 rounded-2xl bg-card border border-border hover-lift ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl ${c.iconBg} flex items-center justify-center shrink-0`}>
                  <c.icon className={`w-6 h-6 ${c.iconColor}`} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{c.name}</h3>
                  <span className="text-sm font-semibold text-primary">{c.concentration}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c.desc}</p>
              <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${badgeStyles[c.badgeType]}`}>
                {c.badge}
              </span>
              <p className="text-xs text-muted-foreground mt-3 italic">{c.property}</p>
            </div>
          ))}
        </div>

        {/* Additives */}
        <div className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.6s" }}>
          <h3 className="text-xl font-display font-semibold text-center mb-6">Optional Additives</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {additives.map((a) => (
              <div key={a.name} className="p-5 rounded-xl bg-card border border-border text-center hover-lift">
                <a.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-display font-semibold text-sm mb-1">{a.name}</h4>
                <p className="text-xs text-muted-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
