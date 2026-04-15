import { Shield, Award, CheckCircle2, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const cards = [
  {
    icon: Award,
    title: "WHO Formula Standards",
    desc: "Formulation strictly follows World Health Organization guidelines ensuring maximum antimicrobial effectiveness and safety compliance.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: Shield,
    title: "Sterile Processing",
    desc: "Every stage operates in contamination-free conditions with sterilized equipment and pharmaceutical-grade raw materials.",
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
  },
  {
    icon: CheckCircle2,
    title: "Quality Checked",
    desc: "Rigorous multi-point quality assurance testing including pH, viscosity, antimicrobial efficacy, and stability analysis.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
  {
    icon: Zap,
    title: "Fast Production",
    desc: "Optimized automated pipeline produces pharmaceutical-grade sanitizer in under 30 minutes per batch with minimal waste.",
    color: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/20",
  },
];

export default function FactorySafety() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Why Our Process is <span className="gradient-text">Safe</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Built on international safety standards with multiple layers of quality assurance at every stage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`p-6 rounded-2xl border ${card.border} ${card.bg} hover-lift`}
            >
              <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center mb-4`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <h3 className="font-display font-semibold mb-2">{card.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
