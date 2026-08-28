import { Reveal } from "./ui/motion-reveal";
import { ArrowRight } from "lucide-react";
import textureBg from "@assets/generated_images/texture.png";

export function CTA() {
  return (
    <section id="contact" className="pt-10 pb-20 md:pt-12 md:pb-24 relative overflow-hidden bg-[#020202]">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-screen"
        style={{
          backgroundImage: `url(${textureBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-[#020202]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center border border-white/10 bg-[#050505]/80 backdrop-blur-sm p-12 md:p-20">
          <Reveal>
            <div className="w-16 h-16 bg-white/5 mx-auto mb-8 flex items-center justify-center">
              <div className="w-3 h-3 bg-primary animate-ping" />
            </div>
          </Reveal>
          
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Ready to automate?
            </h2>
          </Reveal>
          
          <Reveal delay={0.2}>
            <p className="text-xl text-muted-foreground font-light mb-12 max-w-2xl mx-auto">
              Book a 30-minute audit call. We'll map your biggest bottleneck and show you exactly what to build first.
            </p>
          </Reveal>
          
          <Reveal delay={0.3}>
            <a
              href="https://wa.me/918160052455"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex h-16 items-center justify-center bg-foreground px-12 text-background font-mono uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <span className="flex items-center gap-3">
                Initialize <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <div className="mt-8 font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Limited bandwidth. Serious inquiries only.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
