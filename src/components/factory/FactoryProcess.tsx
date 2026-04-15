import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Play, RotateCcw, Droplets, FlaskConical, Beaker, Waves, Sparkles, Wind, CheckCircle2 } from "lucide-react";

const STAGES = [
  {
    id: 1,
    title: "Raw Material Storage",
    subtitle: "Precision-temperature controlled storage tanks",
    tanks: [
      { name: "Ethanol", formula: "C₂H₅OH", percent: "80%", color: "hsl(347, 77%, 50%)", icon: FlaskConical },
      { name: "H₂O₂", formula: "Hydrogen Peroxide", percent: "0.125%", color: "hsl(199, 89%, 48%)", icon: Sparkles },
      { name: "Glycerol", formula: "C₃H₈O₃", percent: "1.45%", color: "hsl(142, 76%, 36%)", icon: Droplets },
      { name: "Pure Water", formula: "H₂O", percent: "~18%", color: "hsl(201, 96%, 32%)", icon: Waves },
    ],
  },
  {
    id: 2,
    title: "Smart Mixing Chamber",
    subtitle: "AI-controlled precision blending system",
  },
  {
    id: 3,
    title: "Reactor Processing Unit",
    subtitle: "Molecular-level antimicrobial activation",
  },
  {
    id: 4,
    title: "Final Filling & Packaging",
    subtitle: "Automated sterile bottling line",
  },
];

function Tank({ name, formula, percent, color, icon: Icon, delay }: {
  name: string; formula: string; percent: string; color: string; icon: any; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="relative group"
    >
      <div className="rounded-2xl border border-border/50 p-5 bg-card/50 backdrop-blur-sm hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/10 transition-all duration-300">
        {/* Tank visual */}
        <div className="relative w-full h-32 rounded-xl overflow-hidden mb-4 bg-[hsl(222,47%,8%)]">
          <motion.div
            initial={{ height: "0%" }}
            animate={{ height: "70%" }}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
            className="absolute bottom-0 left-0 right-0 rounded-b-lg"
            style={{ background: `linear-gradient(to top, ${color}, ${color}88)` }}
          />
          {/* Bubble effects */}
          <motion.div
            animate={{ y: [-5, -20, -5] }}
            transition={{ duration: 2, repeat: Infinity, delay: delay }}
            className="absolute bottom-8 left-1/3 w-2 h-2 rounded-full"
            style={{ background: `${color}66` }}
          />
          <motion.div
            animate={{ y: [-5, -15, -5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: delay + 0.5 }}
            className="absolute bottom-12 left-2/3 w-1.5 h-1.5 rounded-full"
            style={{ background: `${color}44` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon className="w-8 h-8 text-white/80" />
          </div>
        </div>
        <div className="text-center">
          <div className="font-display font-bold text-sm" style={{ color }}>{name}</div>
          <div className="text-[10px] text-muted-foreground">{formula}</div>
          <div className="mt-1 inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border" style={{ borderColor: `${color}44`, color, background: `${color}11` }}>
            {percent}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MixingStage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-xl mx-auto"
    >
      <div className="relative rounded-2xl border border-accent/30 p-8 bg-card/50 backdrop-blur-sm overflow-hidden">
        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />

        {/* Mixer */}
        <div className="relative w-48 h-48 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-2 border-accent/30 bg-[hsl(222,47%,8%)] overflow-hidden">
            <motion.div
              initial={{ height: "0%" }}
              animate={{ height: "60%" }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 via-accent/60 to-transparent"
            />
            {/* Vortex */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 flex items-center justify-center"
            >
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full" />
              <div className="absolute w-0.5 h-full bg-gradient-to-b from-transparent via-white/30 to-transparent rounded-full" />
            </motion.div>
          </div>
          {/* Rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 rounded-full border border-dashed border-accent/20"
          />
        </div>

        <div className="relative text-center space-y-2">
          <div className="font-display font-bold text-accent">Mixing In Progress</div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-sm text-muted-foreground"
          >
            Blending 4 components at 200 RPM...
          </motion.div>
          {/* Progress bar */}
          <div className="w-full h-2 rounded-full bg-muted overflow-hidden mt-3">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, ease: "easeInOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ReactorStage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto"
    >
      <div className="relative rounded-2xl border border-primary/30 p-8 bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

        {/* Pipeline visualization */}
        <div className="relative flex items-center justify-center gap-4 mb-6">
          {/* Input pipe */}
          <div className="flex-1 h-4 rounded-full bg-muted overflow-hidden relative">
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />
          </div>

          {/* Reactor core */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 blur-md"
            />
            <div className="absolute inset-2 rounded-full bg-[hsl(222,47%,8%)] flex items-center justify-center border border-primary/40">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Beaker className="w-8 h-8 text-accent" />
              </motion.div>
            </div>
            {/* Steam particles */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [-10, -40], opacity: [0.6, 0], x: [0, (i - 1) * 10] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                className="absolute -top-2 left-1/2 w-1.5 h-1.5 rounded-full bg-white/40"
              />
            ))}
          </div>

          {/* Output pipe */}
          <div className="flex-1 h-4 rounded-full bg-muted overflow-hidden relative">
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-success/60 to-transparent"
            />
          </div>
        </div>

        <div className="relative text-center space-y-3">
          <div className="font-display font-bold text-primary">Reactor Active</div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Temperature", value: "25°C" },
              { label: "Processing", value: "87%" },
              { label: "pH Level", value: "6.2" },
            ].map((p) => (
              <div key={p.label} className="p-2 rounded-lg bg-muted/50">
                <div className="text-xs text-muted-foreground">{p.label}</div>
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="font-display font-bold text-sm gradient-text"
                >
                  {p.value}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function BottlingStage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-lg mx-auto"
    >
      <div className="relative rounded-2xl border border-success/30 p-8 bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-success/5 to-transparent" />

        {/* Bottle fill animation */}
        <div className="relative flex items-end justify-center gap-6 mb-6 h-48">
          {/* Pipeline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-12 bg-gradient-to-b from-accent/50 to-primary/80"
          />
          <motion.div
            animate={{ height: ["0px", "20px", "0px"] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute top-12 left-1/2 -translate-x-1/2 w-1 bg-primary/60"
          />

          {/* Bottle */}
          <div className="relative w-24 mt-8">
            {/* Bottle neck */}
            <div className="w-8 h-6 mx-auto bg-[hsl(222,47%,12%)] border border-border/50 rounded-t-md" />
            {/* Bottle body */}
            <div className="relative w-24 h-32 bg-[hsl(222,47%,8%)] border border-border/50 rounded-b-xl overflow-hidden">
              <motion.div
                initial={{ height: "0%" }}
                animate={{ height: "85%" }}
                transition={{ duration: 3, ease: "easeOut" }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary via-accent/70 to-accent/30"
              />
              {/* Shine */}
              <div className="absolute inset-y-0 left-2 w-2 bg-white/10 rounded-full" />
            </div>
            {/* Completion glow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 0, 0.6, 0.3] }}
              transition={{ duration: 4, ease: "easeOut" }}
              className="absolute inset-0 rounded-b-xl bg-accent/20 blur-md"
            />
          </div>

          {/* Side fragrance pipe */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute right-1/4 top-1/3 flex items-center gap-1"
          >
            <Wind className="w-4 h-4 text-warning" />
            <div className="w-12 h-0.5 bg-gradient-to-l from-warning/60 to-transparent" />
            <span className="text-[10px] text-warning font-medium">Fragrance</span>
          </motion.div>
        </div>

        <div className="relative text-center space-y-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="inline-flex items-center gap-2 text-success font-display font-bold"
          >
            <CheckCircle2 className="w-5 h-5" /> Production Complete
          </motion.div>
          <div className="text-xs text-muted-foreground">1L WHO-grade sanitizer ready for distribution</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FactoryProcess() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeStage, setActiveStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    if (activeStage >= STAGES.length) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setActiveStage((s) => s + 1), 4000);
    return () => clearTimeout(timer);
  }, [activeStage, isPlaying]);

  const startAnimation = () => {
    setActiveStage(0);
    setIsPlaying(true);
  };

  const replay = () => {
    setActiveStage(0);
    setIsPlaying(true);
  };

  return (
    <section id="factory-process" className="section-padding bg-gradient-to-b from-background via-muted/20 to-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Manufacturing <span className="gradient-text">Pipeline</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
            Watch our 4-stage automated production system transform raw chemicals into pharmaceutical-grade hand sanitizer.
          </p>

          {!isPlaying && activeStage === 0 && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={startAnimation}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm gradient-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Play className="w-4 h-4" /> Start Production
            </motion.button>
          )}
          {!isPlaying && activeStage >= STAGES.length && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={replay}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm gradient-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <RotateCcw className="w-4 h-4" /> Replay Animation
            </motion.button>
          )}
        </div>

        {/* Stage indicators */}
        <div className={`flex items-center justify-center gap-2 md:gap-0 mb-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.1s" }}>
          {STAGES.map((stage, i) => (
            <div key={stage.id} className="flex items-center">
              <button
                onClick={() => { setActiveStage(i); setIsPlaying(false); }}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-xl border text-center min-w-[100px] transition-all duration-300 cursor-pointer ${
                  i === activeStage
                    ? "border-accent bg-accent/10 shadow-lg shadow-accent/20"
                    : i < activeStage
                    ? "border-success/30 bg-success/5"
                    : "border-border bg-card/50"
                }`}
              >
                <div className={`font-display font-bold text-xs ${
                  i === activeStage ? "text-accent" : i < activeStage ? "text-success" : "text-muted-foreground"
                }`}>
                  Stage {stage.id}
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5 hidden sm:block">{stage.title}</div>
              </button>
              {i < STAGES.length - 1 && (
                <svg className="hidden md:block w-8 h-4 text-muted-foreground/40 mx-1" viewBox="0 0 32 16">
                  <path d="M0 8h24M20 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Active stage content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeStage === 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {STAGES[0].tanks!.map((tank, i) => (
                  <Tank key={tank.name} {...tank} delay={i * 0.15} />
                ))}
              </div>
            )}
            {activeStage === 1 && <MixingStage />}
            {activeStage === 2 && <ReactorStage />}
            {activeStage === 3 && <BottlingStage />}
            {activeStage >= STAGES.length && (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-success mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-display font-bold gradient-text mb-2">Production Complete</h3>
                <p className="text-muted-foreground">1L pharmaceutical-grade hand sanitizer produced successfully.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
