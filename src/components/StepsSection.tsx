import { AlertTriangle, Lightbulb, CheckCircle, FlaskConical, Info } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const prepSteps = [
  {
    num: 1,
    title: "Step 1: Preparation & Measurement",
    content: "Precisely measure 800 mL of ethanol using graduated cylinders or volumetric flasks. Ensure measurements are accurate to ±1% to maintain formulation consistency. Work in a well-ventilated area or fume hood due to ethanol volatility. Prepare workspace with all equipment and materials readily accessible.",
    note: { icon: AlertTriangle, color: "text-danger", bg: "bg-danger/10", text: "No smoking or open flames within 5 meters" },
  },
  {
    num: 2,
    title: "Step 2: Add Hydrogen Peroxide",
    content: "Slowly add 1.25 mL of 35% hydrogen peroxide to the ethanol while stirring gently. Mix thoroughly for 1-2 minutes to ensure uniform distribution. Hydrogen peroxide concentration increases antimicrobial effectiveness against resistant spores. Monitor temperature - exothermic reaction possible.",
    note: { icon: Lightbulb, color: "text-warning", bg: "bg-warning/10", text: "Add slowly to prevent excessive heat generation" },
  },
  {
    num: 3,
    title: "Step 3: Incorporate Glycerol",
    content: "Add 14.5 mL of glycerol to the mixture while stirring continuously. Stir for 2-3 minutes until fully homogenized. Glycerol increases viscosity and provides skin-conditioning benefits, preventing the negative effects of alcohol on skin. Watch for smooth integration.",
    note: { icon: CheckCircle, color: "text-success", bg: "bg-success/10", text: "Solution should be clear and homogeneous without separation" },
  },
  {
    num: 4,
    title: "Step 4: Add Distilled Water",
    content: "Add 180 mL of distilled water to bring total volume to approximately 995 mL. Stir thoroughly for 3-5 minutes. Water dilutes the ethanol to recommended concentrations while maintaining antimicrobial efficacy and improving skin tolerability. Ensure complete mixing.",
    note: { icon: Info, color: "text-primary", bg: "bg-primary/10", text: "Final volume should be ~1000 mL (1 liter)" },
  },
  {
    num: 5,
    title: "Step 5: Optional - Add Scent & Color",
    content: "Add 5-10 mL essential oil or fragrance (lavender recommended) for pleasant aroma. Add 2-5 drops of food-grade coloring for visual appeal. Stir well to distribute evenly. These additives improve user experience without compromising antimicrobial performance.",
    note: { icon: Lightbulb, color: "text-warning", bg: "bg-warning/10", text: "Essential oils provide additional antimicrobial properties" },
  },
  {
    num: 6,
    title: "Step 6: Lab Testing & Analysis",
    content: "Conduct pH testing using pH meter (should be 5.5-8.0). Test viscosity using viscometer or by flow rate observation. Perform antimicrobial efficacy tests if laboratory equipped with microbiology capabilities. Measure density, clarity, and stability. Document all findings for quality assurance records.",
    note: { icon: FlaskConical, color: "text-accent", bg: "bg-accent/10", text: "Compare results against WHO reference standards" },
  },
  {
    num: 7,
    title: "Step 7: Bottling & Storage",
    content: "Transfer final product to sterilized amber or clear glass bottles with sealed caps. Label with formulation date, contents, safety warnings, and expiration date. Store at 15-25°C away from direct sunlight and heat sources. Properly stored sanitizer maintains efficacy for 6+ months.",
    note: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", text: "Keep away from heat sources and incompatible chemicals" },
  },
];

export default function StepsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="steps" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Steps of <span className="gradient-text">Preparation</span>
          </h2>
        </div>

        <div className="space-y-6">
          {prepSteps.map((s, i) => (
            <div
              key={s.num}
              className={`relative pl-12 md:pl-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Timeline */}
              <div className="absolute left-0 top-0 flex flex-col items-center">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                  {s.num}
                </div>
                {i < prepSteps.length - 1 && (
                  <div className="w-0.5 h-full bg-border mt-2" />
                )}
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border hover-lift">
                <h3 className="font-display font-semibold text-lg mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.content}</p>
                <div className={`inline-flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg ${s.note.bg}`}>
                  <s.note.icon className={`w-4 h-4 ${s.note.color} shrink-0`} />
                  <span className={s.note.color}>{s.note.text}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
