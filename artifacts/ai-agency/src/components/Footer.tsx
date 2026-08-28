import { FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-[#020202] py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary flex items-center justify-center font-mono text-primary-foreground font-bold text-xs">
              P
            </div>
            <span className="font-display font-bold tracking-widest">
              PIQNALYTIX
            </span>
          </div>
          
          <div className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
            &copy; 2026 Piqnalytix. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6 text-sm font-mono tracking-wider">
            <a href="https://linkedin.com/in/niralikhoda" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a href="https://instagram.com/niralikhoda" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <FaInstagram className="w-4 h-4" />
            </a>
            <a href="https://wa.me/918160052455" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <FaWhatsapp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
