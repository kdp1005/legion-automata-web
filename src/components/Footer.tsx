export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-800/40 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="h-4 w-1 bg-accent rounded-sm" />
              <div className="h-2.5 w-1 bg-accent/40 rounded-sm" />
            </div>
            <span className="text-sm font-semibold tracking-wide text-navy-400">
              LEGION AUTOMATA
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-navy-600">
            <a href="#services" className="hover:text-navy-400 transition-colors">Services</a>
            <a href="#capabilities" className="hover:text-navy-400 transition-colors">Capabilities</a>
            <a href="#about" className="hover:text-navy-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-navy-400 transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <div className="text-xs text-navy-600">
            &copy; {year} Legion Automata LLC. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
