export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-navy-800/40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-start">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="glow-line w-12" />
              <span className="text-xs font-semibold tracking-widest uppercase text-accent">
                About
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-100 tracking-tight">
              Engineering-first.
            </h2>
            <p className="mt-6 text-navy-400 leading-relaxed">
              Legion Automata is a manufacturing automation integrator based in Utah.
              We design, build, and commission systems that move product — robot arm
              workcells, PLC-controlled production lines, custom fixtures, and the
              software that ties it all together.
            </p>
            <p className="mt-4 text-navy-400 leading-relaxed">
              Founded by Kyle Peterson, we combine hands-on controls engineering
              (Allen-Bradley, Siemens, Beckhoff) with modern software skills —
              Python, computer vision, and full-stack dashboards — to deliver
              automation that's reliable and easy to operate.
            </p>
            <p className="mt-4 text-navy-400 leading-relaxed">
              We believe the best automation is the kind your operators trust.
              That means clean wiring, clear HMIs, solid documentation, and AI
              applied only where it genuinely improves throughput or quality —
              not because it looks good in a pitch deck.
            </p>
          </div>

          {/* Right — Values */}
          <div className="space-y-8">
            {[
              {
                title: 'Ship Working Systems',
                description:
                  'Every project ends with a running system on your floor — wired, programmed, tested, and documented. No prototypes left on a bench.',
              },
              {
                title: 'No Vendor Lock-In',
                description:
                  'Open protocols (OPC-UA, MQTT, Modbus), standard PLCs, and documented code. You own the system and can maintain it without us.',
              },
              {
                title: 'Transparent Process',
                description:
                  'Weekly updates, video demos of bench tests, and shared documentation. You know exactly where the project stands at all times.',
              },
              {
                title: 'Pragmatic AI',
                description:
                  'We add vision or ML when it measurably improves quality or throughput. If a photoelectric sensor solves the problem, we\'ll tell you.',
              },
            ].map((value) => (
              <div key={value.title} className="flex gap-4">
                <div className="mt-1.5 shrink-0">
                  <div className="h-2 w-2 rounded-full bg-accent/60" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy-100">{value.title}</h3>
                  <p className="mt-1 text-sm text-navy-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
