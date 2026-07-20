import { Reveal } from "./ui/motion-reveal";
import { Database, Network, Cpu, Settings2 } from "lucide-react";

const services = [
  {
    icon: <Network className="w-8 h-8" />,
    title: "Workflow Automation",
    description: "Eliminate manual data entry. We connect your entire stack to operate as a single, flawless nervous system.",
    metric: "80% Time Saved"
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Data Pipelines",
    description: "Extract, transform, and route data in real-time. Turn messy inputs into clean, actionable intelligence.",
    metric: "Zero Data Loss"
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "AI Agents",
    description: "Deploy autonomous systems that read emails, draft responses, and execute tasks exactly like your best employee.",
    metric: "24/7 Execution"
  },
  {
    icon: <Settings2 className="w-8 h-8" />,
    title: "Custom Integrations",
    description: "When APIs don't exist, we build them. We force legacy software to talk to modern infrastructure.",
    metric: "100% Reliable"
  }
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-[#050505] relative border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <div className="max-w-2xl">
            <Reveal>
              <div className="font-mono text-primary uppercase tracking-widest text-sm mb-4">01. Our Capabilities</div>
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
              We audit your operations, find the friction, and engineer it out of existence.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={0.1 * index} width="w-full">
              <div className="bg-[#050505] p-12 h-full group hover:bg-[#080808] transition-colors duration-500">
                <div className="text-primary mb-8 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-12 font-light">
                  {service.description}
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-8 h-px bg-primary" />
                  <span className="font-mono text-sm tracking-widest uppercase text-foreground">{service.metric}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
