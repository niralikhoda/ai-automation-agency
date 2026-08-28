import { motion } from "framer-motion";
import { Link } from "wouter";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-white/10"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center font-mono text-primary-foreground font-bold text-lg group-hover:scale-95 transition-transform">
            P
          </div>
          <span className="font-display font-bold text-xl tracking-wide">
            PIQNALYTIX
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-mono tracking-wider">
          <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">01. SERVICES</a>
          <a href="#process" className="text-muted-foreground hover:text-primary transition-colors">02. PROCESS</a>
          <a href="#outcomes" className="text-muted-foreground hover:text-primary transition-colors">03. OUTCOMES</a>
        </nav>

        <div className="flex items-center gap-4">
          <a href="https://wa.me/918160052455" target="_blank" rel="noopener noreferrer" className="hidden md:flex h-10 px-6 items-center justify-center bg-white/5 hover:bg-primary hover:text-primary-foreground text-foreground font-mono text-sm uppercase tracking-wider transition-all duration-300">
            Initialize
          </a>
        </div>
      </div>
    </motion.header>
  );
}
