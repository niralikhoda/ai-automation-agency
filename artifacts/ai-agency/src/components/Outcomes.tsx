import { Reveal } from "./ui/motion-reveal";

const outcomes = [
  {
    stat: "2,200+",
    label: "Queries Handled Monthly",
    company: "Global Enterprise"
  },
  {
    stat: "60%",
    label: "Faster Lead Response",
    company: "Real Estate"
  },
  {
    stat: "3x",
    label: "Content Output",
    company: "Hospitality"
  }
];

export function Outcomes() {
  return (
    <section id="outcomes" className="pt-12 pb-8 md:pt-10 md:pb-10 scroll-mt-28 bg-[#050505] border-y border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-8">
          <Reveal>
            <div className="font-mono text-primary uppercase tracking-widest text-sm mb-4">03. Performance Metrics</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              We measure success in throughput, not hours.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {outcomes.map((outcome, i) => (
            <Reveal key={i} delay={0.2 + (i * 0.1)}>
              <div className="border border-white/5 p-10 bg-[#080808] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[100px] group-hover:bg-primary/10 transition-colors duration-500" />
                
                <div className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4 tracking-tighter">
                  {outcome.stat}
                </div>
                <div className="font-mono text-sm text-primary uppercase tracking-wider mb-8">
                  {outcome.label}
                </div>
                
                <div className="h-px w-full bg-white/5 mb-6" />
                
                <div className="text-sm text-muted-foreground flex items-center justify-between">
                  <span>Sector</span>
                  <span className="text-white/80">{outcome.company}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
