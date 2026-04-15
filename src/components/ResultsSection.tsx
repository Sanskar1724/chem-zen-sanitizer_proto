import { Droplets, ShieldCheck, Heart, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const results = [
  { icon: Droplets, color: "text-primary", bg: "bg-primary/10", title: "Clarity", value: "Crystal Clear", desc: "Clear liquid, no particles, professional appearance" },
  { icon: ShieldCheck, color: "text-success", bg: "bg-success/10", title: "Efficacy", value: "99.9%", desc: "Microbial reduction, effective against pathogens" },
  { icon: Heart, color: "text-warning", bg: "bg-warning/10", title: "Skin-Friendly", value: "Non-Irritant", desc: "Glycerol enriched, dermatologically tested" },
  { icon: Clock, color: "text-accent", bg: "bg-accent/10", title: "Stability", value: "6+ Months", desc: "Long shelf life, stable formulation" },
];

export default function ResultsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="results" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Project <span className="gradient-text">Results</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((r, i) => (
            <div
              key={r.title}
              className={`p-6 rounded-2xl bg-card border border-border hover-lift text-center ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${r.bg} flex items-center justify-center mx-auto mb-4`}>
                <r.icon className={`w-7 h-7 ${r.color}`} />
              </div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">{r.title}</div>
              <div className="text-2xl font-display font-bold mb-2">{r.value}</div>
              <p className="text-xs text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
