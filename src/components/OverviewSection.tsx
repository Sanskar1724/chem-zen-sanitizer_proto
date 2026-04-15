import { Beaker, Shield, Microscope, Award, CheckCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  { icon: Beaker, title: "Antimicrobial Chemistry", desc: "Deep dive into how ethanol denatures proteins and destroys pathogenic organisms at molecular level" },
  { icon: Shield, title: "Quality Assurance", desc: "Learn rigorous testing protocols, pH measurement, viscosity analysis, and efficacy verification" },
  { icon: Microscope, title: "Scientific Method", desc: "Apply hypothesis testing, collect data, analyze results, and document findings professionally" },
];

const objectives = [
  "Understand antimicrobial mechanisms",
  "Master precision chemical mixing",
  "Apply WHO formulation standards",
  "Conduct quality control testing",
  "Calculate chemical ratios accurately",
  "Implement safety protocols",
];

export default function OverviewSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="overview" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Understanding <span className="gradient-text">Antimicrobial Chemistry</span>
          </h2>
          <p className="max-w-3xl mx-auto text-muted-foreground leading-relaxed">
            Hand sanitizers are engineered antimicrobial solutions designed to rapidly eliminate harmful pathogens
            including bacteria, viruses, and fungi on skin surfaces. This comprehensive project provides practical
            experience with industrial chemical formulation, professional mixing protocols, rigorous quality assurance,
            and compliance with World Health Organization standards.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`p-6 rounded-2xl bg-card border border-border hover-lift ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div
            className={`p-6 rounded-2xl bg-card border border-border ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.5s" }}
          >
            <h3 className="text-lg font-display font-semibold mb-4">Learning Objectives</h3>
            <ul className="space-y-3">
              {objectives.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`p-6 rounded-2xl gradient-primary text-primary-foreground ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.65s" }}
          >
            <Award className="w-10 h-10 mb-4 opacity-90" />
            <h3 className="text-lg font-display font-semibold mb-2">WHO Guidelines Compliant</h3>
            <p className="text-sm leading-relaxed opacity-90">
              Our formulation strictly follows World Health Organization guidelines for maximum effectiveness
              and safety. Certified protocols ensure pharmaceutical-grade quality standards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
