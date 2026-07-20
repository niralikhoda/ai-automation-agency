import { Reveal } from "./ui/motion-reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import processImage from "@assets/generated_images/process-1.png";

const steps = [
  {
    num: "01",
    title: "Audit & Architecture",
    desc: "We don't guess. We map every click, every transfer, every bottleneck in your current operation to design the optimal system architecture."
  },
  {
    num: "02",
    title: "Engineering & Integration",
    desc: "Our team builds the data pipelines, trains the AI models, and constructs the automation logic in a secure sandbox environment."
  },
  {
    num: "03",
    title: "Deployment & Scale",
    desc: "We flip the switch. Your new system goes live, replacing manual effort with flawless, instantaneous execution."
  }
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="process" className="py-32 bg-[#020202] relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div>
            <Reveal>
              <div className="font-mono text-primary uppercase tracking-widest text-sm mb-4">02. Execution Model</div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
                Surgical precision. <br/>
                From audit to deployment.
              </h2>
            </Reveal>

            <div className="space-y-12">
              {steps.map((step, index) => (
                <Reveal key={step.num} delay={0.2 + (index * 0.1)}>
                  <div className="flex gap-6 group">
                    <div className="flex flex-col items-center">
                      <div className="font-mono text-lg text-primary/50 group-hover:text-primary transition-colors">
                        {step.num}
                      </div>
                      {index !== steps.length - 1 && (
                        <div className="w-px h-full bg-white/10 mt-4 group-hover:bg-primary/30 transition-colors" />
                      )}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-display font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="relative h-[600px] hidden lg:block overflow-hidden border border-white/10">
            <motion.img 
              style={{ y, scale: 1.1 }}
              src={processImage} 
              alt="System architecture visualization" 
              className="absolute inset-0 w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-xs font-mono text-primary mb-2">SYSTEM.STATE</div>
                  <div className="font-display text-xl font-bold">Assembly Complete</div>
                </div>
                <div className="w-12 h-12 border border-white/20 flex items-center justify-center rounded-full animate-spin-slow">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
