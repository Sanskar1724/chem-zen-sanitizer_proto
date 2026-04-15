import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import blockDiagram from "@/assets/block-diagram.jpg";
import processFlowDiagram from "@/assets/process-flow-diagram.jpg";

const steps = [
  { label: "Prepare", sub: "Measure ingredients", color: "text-danger", bg: "bg-danger/10", border: "border-danger/30" },
  { label: "Mix", sub: "Initial mixing", color: "text-primary", bg: "bg-primary/10", border: "border-primary/30" },
  { label: "React", sub: "Chemical reaction", color: "text-success", bg: "bg-success/10", border: "border-success/30" },
  { label: "Formulate", sub: "Base formation", color: "text-warning", bg: "bg-warning/10", border: "border-warning/30" },
  { label: "Add", sub: "Additives", color: "text-accent", bg: "bg-accent/10", border: "border-accent/30" },
  { label: "Product", sub: "Quality check", color: "text-primary", bg: "bg-primary/10", border: "border-primary/30" },
];

const params = [
  { label: "Final pH Level", sub: "Optimal range for skin compatibility", value: "5.5 - 8.0" },
  { label: "Antimicrobial Efficacy", sub: "Percentage of microorganisms eliminated", value: "99.9%" },
  { label: "Viscosity", sub: "Pour rate and application thickness", value: "2-5 cP" },
  { label: "Storage Stability", sub: "Shelf life at optimal conditions", value: "6+ Months" },
];

export default function ProcessSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="process" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Process Flow <span className="gradient-text">Optimization</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            From raw materials to pharmaceutical-grade product. Step-by-step transformation of ingredients.
          </p>
        </div>

        {/* Diagrams */}
        <div className={`grid md:grid-cols-2 gap-8 mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.1s" }}>
          <div className="rounded-2xl overflow-hidden border border-border bg-card p-4">
            <h3 className="font-display font-semibold text-lg mb-3 text-center">Block Diagram</h3>
            <img src={blockDiagram} alt="Block diagram showing the hand sanitizer production flow from raw materials through mixing and reaction to final product" className="w-full rounded-xl" />
          </div>
          <div className="rounded-2xl overflow-hidden border border-border bg-card p-4">
            <h3 className="font-display font-semibold text-lg mb-3 text-center">Process Flow Diagram</h3>
            <img src={processFlowDiagram} alt="Detailed process flow diagram showing equipment and steps for hand sanitizer manufacturing" className="w-full rounded-xl" />
          </div>
        </div>

        {/* Process Flow */}
        <div className={`mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-0">
            {steps.map((s, i) => (
              <div key={s.label} className="flex items-center">
                <div className={`px-4 py-3 md:px-6 md:py-4 rounded-xl border ${s.border} ${s.bg} text-center min-w-[100px]`}>
                  <div className={`font-display font-bold text-sm ${s.color}`}>{s.label}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{s.sub}</div>
                </div>
                {i < steps.length - 1 && (
                  <svg className="hidden md:block w-8 h-4 text-muted-foreground/40 mx-1" viewBox="0 0 32 16">
                    <path d="M0 8h24M20 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Parameters */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.4s" }}>
          {params.map((p) => (
            <div key={p.label} className="p-5 rounded-2xl bg-card border border-border hover-lift text-center">
              <div className="text-2xl font-display font-bold gradient-text mb-1">{p.value}</div>
              <div className="font-semibold text-sm mb-0.5">{p.label}</div>
              <div className="text-xs text-muted-foreground">{p.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
