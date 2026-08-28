import { Reveal } from "./ui/motion-reveal";
import { Database, Network, Cpu, GraduationCap } from "lucide-react";

const services = [
  {
    icon: <Network className="w-8 h-8" />,
    title: "Workflow Automation",
    description: "We connect your entire stack into one nervous system. CRM, invoicing, support, marketing — automated end to end.",
    useCaseLabel: "DELIVERED",
    useCaseLine: "A closed-loop ad-to-lead pipeline: campaign launch, lead capture, AI qualification, CRM handoff — no human in the chain.",
    metric: "80% Time Saved"
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Voice AI Agents",
    description: "Multilingual voice agents that qualify leads, handle support, and close loops — in the regional Indian languages your customers actually speak.",
    useCaseLabel: "DELIVERED",
    useCaseLine: "A regional-language voice agent qualifying inbound calls in under 30 seconds, round the clock.",
    metric: "24/7 Execution"
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "AI Strategy Consulting",
    description: "Fractional AI advisory. We identify what to automate, what to build, and what to skip — so budget goes where revenue moves.",
    useCaseLabel: "DELIVERED",
    useCaseLine: "Automation roadmap for a multi-city automotive dealership group — what to build, what to buy, what to leave alone.",
    metric: "Zero Wasted Budget"
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Corporate AI Training",
    description: "Hands-on workshops from C-suite strategy sessions to developer deep-dives on agents, RAG, and production ML.",
    useCaseLabel: "DELIVERED",
    useCaseLine: "AI Foundations for a dealership network. AI-for-Marketing for a real estate developer. MCP faculty development at a state university.",
    metric: "180+ Upskilled"
  }
];

export function Services() {
  return (
    <section id="services" className="pt-12 pb-10 md:pt-8 md:pb-6 scroll-mt-28 bg-[#050505] relative border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-5 md:mb-3">
          <div className="max-w-2xl">
            <Reveal>
              <div className="font-mono text-primary uppercase tracking-widest text-sm mb-4">01. What We Build</div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                Brute force is obsolete. <br/>
                <span className="text-muted-foreground">Precision engineering is here.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-muted-foreground font-mono mt-8 md:mt-0 text-sm max-w-xs text-right">
              Four capabilities. One outcome: you run faster, leaner, and smarter than your competition.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={0.1 * index} width="w-full">
              <div className="bg-[#050505] p-6 md:p-5 h-full flex flex-col group hover:bg-[#080808] transition-colors duration-500">
                <div className="text-primary mb-4 md:mb-3 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-xl md:text-lg font-display font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-3 md:mb-2 font-light text-sm md:text-xs">
                  {service.description}
                </p>
                <div className="mb-4 md:mb-3">
                  <div className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-1">
                    {service.useCaseLabel}
                  </div>
                  <p className="text-xs md:text-[11px] text-muted-foreground/60 leading-relaxed font-light">
                    {service.useCaseLine}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-primary" />
                  <span className="font-mono text-sm md:text-xs tracking-widest uppercase text-foreground">{service.metric}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
