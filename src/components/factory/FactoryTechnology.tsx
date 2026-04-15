import { Cpu, Activity, Eye, Package } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const techs = [
  {
    icon: Cpu,
    title: "IoT Sensors",
    desc: "Real-time temperature, pressure, and concentration monitoring throughout the pipeline with 0.01% accuracy.",
    stat: "99.99%",
    statLabel: "Accuracy",
  },
  {
    icon: Activity,
    title: "Smart Mixers",
    desc: "Variable-speed precision mixing with automated RPM adjustment based on viscosity feedback loops.",
    stat: "200",
    statLabel: "RPM Max",
  },
  {
    icon: Eye,
    title: "AI Monitoring",
    desc: "Machine learning algorithms detect anomalies in real-time and auto-adjust parameters for optimal output.",
    stat: "24/7",
    statLabel: "Monitoring",
  },
  {
    icon: Package,
    title: "Auto Packaging",
    desc: "Sterile robotic bottling with laser-sealed caps, auto-labeling, and batch tracking via QR codes.",
    stat: "500+",
    statLabel: "Units/Hour",
  },
];

export default function FactoryTechnology() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Technology <span className="gradient-text">Used</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Cutting-edge industrial automation powering every step of our manufacturing process.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border hover-lift overflow-hidden relative"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-primary/0 group-hover:from-accent/5 group-hover:to-primary/5 transition-all duration-500" />

              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <tech.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display font-semibold mb-2">{tech.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{tech.desc}</p>
                <div className="pt-3 border-t border-border">
                  <div className="text-xl font-display font-bold gradient-text">{tech.stat}</div>
                  <div className="text-[10px] text-muted-foreground">{tech.statLabel}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
