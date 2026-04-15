import { Cross, Building, MapPin, Home, Zap, Shield, Heart, Sparkles, TrendingUp, Users, Leaf } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const applications = [
  { icon: Cross, title: "Hospitals", desc: "Medical-grade sanitation for healthcare professionals and patients" },
  { icon: Building, title: "Schools", desc: "Educational institutions for student and staff protection" },
  { icon: MapPin, title: "Public Spaces", desc: "High-traffic areas including airports, malls, offices" },
  { icon: Home, title: "Residential Use", desc: "Personal daily hygiene for families and individuals" },
];

const advantages = [
  { icon: Shield, title: "WHO Compliant", desc: "Formulation strictly follows World Health Organization guidelines for maximum safety and effectiveness" },
  { icon: Zap, title: "Rapid Action", desc: "Eliminates 99.9% of pathogens within 15-30 seconds of application" },
  { icon: Heart, title: "Skin-Friendly", desc: "Glycerol-enriched formula prevents dryness and irritation with regular use" },
  { icon: TrendingUp, title: "Cost-Effective", desc: "Simple production process using readily available chemicals keeps costs low" },
  { icon: Users, title: "Scalable Production", desc: "Easily scalable from laboratory batches to industrial manufacturing volumes" },
  { icon: Leaf, title: "Eco-Friendly", desc: "Biodegradable ingredients with minimal environmental impact and no toxic residues" },
  { icon: Sparkles, title: "Customizable", desc: "Optional additives allow customization of scent, color, and additional skin benefits" },
];

export default function ApplicationsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="applications" className="section-padding bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Applications, Uses & <span className="gradient-text">Advantages</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            From hospitals to homes — discover where our formulation makes an impact and why it stands out.
          </p>
        </div>

        {/* Applications */}
        <div className={`mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.1s" }}>
          <h3 className="text-2xl font-display font-semibold text-center mb-8">Real-World Applications</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {applications.map((a, i) => (
              <div
                key={a.title}
                className="p-6 rounded-2xl bg-card border border-border hover-lift text-center"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <a.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-display font-semibold mb-1">{a.title}</h4>
                <p className="text-sm text-muted-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Advantages */}
        <div className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.3s" }}>
          <h3 className="text-2xl font-display font-semibold text-center mb-8">Key Advantages</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {advantages.map((a, i) => (
              <div
                key={a.title}
                className="p-5 rounded-2xl bg-card border border-border hover-lift flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <a.icon className="w-5 h-5 text-success" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm mb-1">{a.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
