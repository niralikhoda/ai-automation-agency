import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal, FadeIn } from "./ui/motion-reveal";
import heroAbstract from "@assets/generated_images/hero-abstract.png";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-[#020202]">
      {/* Background Noise & Image */}
      <div className="absolute inset-0 z-0 bg-[#020202]">
        <motion.div style={{ y, opacity }} className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/50 via-transparent to-[#020202] z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020202] via-transparent to-transparent z-10" />
          <img 
            src={heroAbstract} 
            alt="Abstract technology" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
          />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 bg-primary animate-pulse" />
              <span className="font-mono text-primary uppercase tracking-widest text-sm">
                System Status: Active
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] tracking-tighter mb-8 text-foreground">
              We build <span className="text-white/20">AI agents</span><br />
              that amplify <span className="text-primary">businesses.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mb-12 leading-relaxed">
              Stop throwing humans at repetitive problems. We engineer production AI: multi-agent orchestration and human-in-the-loop control.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="https://wa.me/918160052455" target="_blank" rel="noopener noreferrer" className="group relative inline-flex h-14 items-center justify-center bg-primary px-8 text-primary-foreground font-mono uppercase tracking-wider overflow-hidden">
                <span className="relative z-10 flex items-center gap-3">
                  Book an Audit <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </a>
              <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground uppercase tracking-widest">
                <span className="opacity-50">01</span>
                <span className="h-px w-12 bg-white/20" />
                <span>Scroll to inspect</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none z-20" 
           style={{
             backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
             backgroundSize: '4rem 4rem'
           }} 
      />
    </section>
  );
}
