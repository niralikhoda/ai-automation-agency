export function Footer() {
  return (
    <footer className="bg-[#020202] py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary flex items-center justify-center font-mono text-primary-foreground font-bold text-xs">
              O
            </div>
            <span className="font-display font-bold tracking-widest">
              O-VOID
            </span>
          </div>
          
          <div className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
            &copy; {new Date().getFullYear()} O-Void Systems. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6 text-sm font-mono tracking-wider">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
