import { AlertTriangle, Shield, ClipboardList, FlaskConical, Beaker, TestTube, Gauge } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const equipment = [
  { icon: FlaskConical, name: "Graduated Cylinders", desc: "For precise liquid measurement" },
  { icon: Beaker, name: "Beakers", desc: "For mixing and combining chemicals" },
  { icon: TestTube, name: "Stirring Rods", desc: "For thorough mixing and blending" },
  { icon: Gauge, name: "pH Meter", desc: "For testing acidity levels" },
];

const safetyProcedures = [
  "Wear gloves (nitrile or latex) throughout process",
  "Use safety goggles to protect eyes",
  "Work in well-ventilated area or fume hood",
  "No eating or drinking in laboratory",
  "Keep fire extinguisher nearby",
  "Wash hands thoroughly after handling chemicals",
  "Report spills immediately",
];

const additionalPrecautions = [
  "Use volumetric flasks for accuracy",
  "Label all containers clearly",
  "Keep material safety data sheets (MSDS) accessible",
  "Never mix with other chemicals without guidance",
  "Clean equipment immediately after use",
  "Dispose of waste according to regulations",
];

export default function SafetySection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="safety" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Safety & <span className="gradient-text">Equipment</span>
          </h2>
        </div>

        {/* Equipment */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.15s" }}>
          {equipment.map((e) => (
            <div key={e.name} className="p-5 rounded-xl bg-card border border-border hover-lift text-center">
              <e.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <h4 className="font-display font-semibold text-sm mb-1">{e.name}</h4>
              <p className="text-xs text-muted-foreground">{e.desc}</p>
            </div>
          ))}
        </div>

        {/* Warnings */}
        <div className="grid md:grid-cols-3 gap-6">
          <div
            className={`p-6 rounded-2xl bg-danger/5 border border-danger/20 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-danger" />
              <h3 className="font-display font-bold text-sm uppercase text-danger">Ethanol Flammability Warning</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ethanol is highly flammable. Keep away from open flames, sparks, and heat sources. Store in designated
              flammable cabinet. Ensure proper ventilation at all times. Use in fume hood when possible.
            </p>
          </div>

          <div
            className={`p-6 rounded-2xl bg-card border border-border ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-primary" />
              <h3 className="font-display font-semibold text-sm">Safety Procedures</h3>
            </div>
            <ul className="space-y-2">
              {safetyProcedures.map((p) => (
                <li key={p} className="text-xs text-muted-foreground flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`p-6 rounded-2xl bg-warning/5 border border-warning/20 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <ClipboardList className="w-6 h-6 text-warning" />
              <h3 className="font-display font-semibold text-sm">Additional Precautions</h3>
            </div>
            <ul className="space-y-2">
              {additionalPrecautions.map((p) => (
                <li key={p} className="text-xs text-muted-foreground flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-warning mt-1.5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
