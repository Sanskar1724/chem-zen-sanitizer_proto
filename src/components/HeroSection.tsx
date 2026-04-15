import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary to-background">
      {/* Floating blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-5xl mx-auto px-4 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase gradient-primary text-primary-foreground mb-6">
            Advanced Chemical Engineering Project
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight mb-6"
        >
          Professional{" "}
          <span className="gradient-text">Hand Sanitizer</span>{" "}
          Production
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed mb-10"
        >
          Master the complete chemistry of antimicrobial formulation through hands-on laboratory experience.
          Learn WHO-recommended specifications, precision mixing techniques, quality control protocols,
          and professional manufacturing standards. This project combines theoretical chemistry knowledge
          with practical skills in chemical engineering, sterilization methods, and pharmaceutical-grade production processes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#overview"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm gradient-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Explore Project <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#process"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm border-2 border-primary/20 text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300"
          >
            <Play className="w-4 h-4" /> View Process
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { value: "7", label: "Production Steps" },
            { value: "4", label: "Main Chemicals" },
            { value: "99.9%", label: "Effectiveness" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl md:text-3xl font-display font-bold gradient-text">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
