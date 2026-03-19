export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Status badge */}
        <div className="animate-fade-up flex items-center gap-2 mb-8">
          <div className="glow-dot" />
          <span className="text-xs font-medium tracking-widest uppercase text-accent/80">
            Accepting New Projects
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up animate-delay-100 text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-navy-100 max-w-4xl">
          Manufacturing Automation,{' '}
          <span className="text-accent">Intelligently Integrated.</span>
        </h1>

        {/* Subheadline */}
        <p className="animate-fade-up animate-delay-200 mt-6 text-lg md:text-xl text-navy-400 max-w-2xl leading-relaxed">
          We design, build, and deploy automation systems — from robot arm workcells 
          and PLC programming to AI-powered inspection and custom benchtop equipment — 
          for manufacturers who need to move faster with fewer hands.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up animate-delay-300 mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-accent-dark transition-colors"
          >
            Schedule a Consultation
            <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-md border border-navy-700 px-6 py-3 text-sm font-semibold text-navy-300 hover:border-navy-600 hover:text-navy-100 transition-colors"
          >
            View Services
          </a>
        </div>

        {/* Metrics bar */}
        <div className="animate-fade-up animate-delay-400 mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-navy-800/60 pt-8">
          {[
            { value: 'Robot Arms', label: 'Integration & Programming' },
            { value: 'PLC / HMI', label: 'Controls & SCADA' },
            { value: 'AI + Vision', label: 'Inspection & Automation' },
            { value: 'Utah', label: 'Based & Operating' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-xl font-bold text-accent">{stat.value}</div>
              <div className="mt-1 text-xs text-navy-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
