import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./ui/motion-reveal";

const steps = [
  {
    num: "01",
    title: "Audit & Architecture",
    desc: "We don't guess. We map every click, every transfer, every bottleneck in your current operation to design the optimal system architecture."
  },
  {
    num: "02",
    title: "Engineering & Integration",
    desc: "We build the pipelines, configure the models, and construct the automation logic — tested in a secure sandbox before it touches production."
  },
  {
    num: "03",
    title: "Deployment & Scale",
    desc: "We flip the switch. Your new system goes live, replacing manual effort with flawless, instantaneous execution. Then we optimize continuously."
  }
];

function AuditPanel() {
  const rows = [
    { label: "PROCESSES MAPPED", value: "14" },
    { label: "HANDOFFS TRACED", value: "38" },
    { label: "MANUAL TOUCHPOINTS / WK", value: "212" },
  ];
  return (
    <div>
      <div className="font-mono text-xs text-primary uppercase tracking-widest mb-5">
        SYSTEM.STATE — SCANNING
      </div>
      <div className="text-lg font-display font-bold mb-6">Scanning operations</div>
      <div className="space-y-3 mb-5">
        {rows.map(row => (
          <div key={row.label} className="flex justify-between items-center font-mono text-xs py-2 border-b border-white/5">
            <span className="text-muted-foreground/60 uppercase tracking-widest">{row.label}</span>
            <span className="text-foreground tabular-nums">{row.value}</span>
          </div>
        ))}
        <div className="flex justify-between items-center font-mono text-xs bg-primary/10 border border-primary/20 rounded-md px-4 py-3 mt-2">
          <span className="text-primary uppercase tracking-widest">↯ BOTTLENECK</span>
          <span className="text-primary">Manual lead routing</span>
        </div>
      </div>
      <div className="bg-white/[0.03] rounded-lg p-4 border border-white/10 font-mono text-xs text-muted-foreground/50 leading-relaxed">
        Highest-cost delay: 4.2 hr avg response from enquiry to first contact.
        Opportunity: immediate qualification via voice agent.
      </div>
    </div>
  );
}

function PipelinePanel() {
  const stages = [
    "Enquiry received",
    "Enrich & score",
    "Voice agent qualifies",
    "Route to owner",
    "Sync to CRM",
  ];
  return (
    <div>
      <div className="font-mono text-xs text-primary uppercase tracking-widest mb-5">
        SYSTEM.STATE — BUILDING
      </div>
      <div className="text-lg font-display font-bold mb-6">Wiring the pipeline</div>
      <div className="space-y-2 mb-6">
        {stages.map((stage, i) => (
          <div key={stage} className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full border border-primary/50 flex items-center justify-center flex-shrink-0">
              <span className="font-mono text-[10px] text-primary leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="flex-1 bg-white/[0.04] rounded-lg px-4 py-2.5 border border-white/10">
              <span className="text-sm text-foreground/85">{stage}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
        ⬡&nbsp; Running in sandbox — not yet in production
      </div>
    </div>
  );
}

function LivePanel() {
  const checks = [
    "Pipeline deployed",
    "Voice agent online",
    "Monitoring active",
  ];
  const metrics = [
    { label: "RESPONSE TIME", value: "< 30 sec" },
    { label: "QUERIES / MONTH", value: "2,200+" },
    { label: "UPTIME", value: "99.9%" },
  ];
  return (
    <div>
      <div className="font-mono text-xs text-primary uppercase tracking-widest mb-5">
        SYSTEM.STATE — LIVE
      </div>
      <div className="text-lg font-display font-bold mb-6">Live in production</div>
      <div className="space-y-3 mb-6">
        {checks.map(check => (
          <div key={check} className="flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-foreground/90">{check}</span>
          </div>
        ))}
      </div>
      <div className="space-y-0">
        {metrics.map(m => (
          <div
            key={m.label}
            className="flex justify-between items-center font-mono text-xs py-3 border-t border-white/10"
          >
            <span className="text-muted-foreground/60 uppercase tracking-widest">{m.label}</span>
            <span className="text-foreground tabular-nums">{m.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const panels = [<AuditPanel />, <PipelinePanel />, <LivePanel />];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "center 40%"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!userInteracted) {
      if (latest < 0.35) setActiveStep(0);
      else if (latest < 0.7) setActiveStep(1);
      else setActiveStep(2);
    }
  });

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    setUserInteracted(true);
  };

  return (
    <section
      id="process"
      className="pt-10 pb-20 scroll-mt-28 bg-[#020202] relative overflow-hidden"
      ref={sectionRef}
    >
      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="mb-8">
          <div className="font-mono text-primary uppercase tracking-widest text-sm mb-4">
            02. How We Work
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Surgical precision.{" "}
            <span className="text-muted-foreground">From audit to deployment.</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Accordion steps */}
          <div className="flex flex-col">
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <div
                  key={step.num}
                  onClick={() => handleStepClick(index)}
                  className={`
                    pl-6 py-7 border-l-2 cursor-pointer select-none
                    transition-colors duration-300
                    ${isActive ? "border-primary" : "border-white/10 hover:border-white/25"}
                    ${index < steps.length - 1 ? "mb-1" : ""}
                  `}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-sm transition-colors duration-300 ${
                        isActive ? "text-primary" : "text-muted-foreground/30"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`font-display font-bold text-xl transition-colors duration-300 ${
                        isActive ? "text-foreground" : "text-muted-foreground/35"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="desc"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-muted-foreground font-light leading-relaxed mt-4 pr-4">
                          {step.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: State panel */}
          <div className="lg:sticky lg:top-32">
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 min-h-[340px] relative overflow-hidden">
              {/* Subtle cyan glow at top-left */}
              <div className="absolute -top-16 -left-16 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  {panels[activeStep]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
