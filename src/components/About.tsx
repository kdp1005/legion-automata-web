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
              Legion Automata is an automation integration company based in Utah. 
              We specialize in bridging the gap between cutting-edge AI research and 
              real-world industrial deployment.
            </p>
            <p className="mt-4 text-navy-400 leading-relaxed">
              Founded by Kyle Peterson, we bring deep expertise in robotics software
              (ROS2, autonomous navigation, computer vision) combined with full-stack 
              engineering to deliver systems that actually work on the factory floor — 
              not just in the lab.
            </p>
            <p className="mt-4 text-navy-400 leading-relaxed">
              We believe the next wave of automation isn't just about hardware — it's 
              about the intelligence layer. LLM-based task planning, real-time 
              vision systems, and intuitive operator interfaces are what separate 
              modern automation from the legacy systems of the past.
            </p>
          </div>

          {/* Right — Values */}
          <div className="space-y-8">
            {[
              {
                title: 'Ship Working Systems',
                description:
                  'We don\'t deliver slide decks. Every engagement produces deployable software and integrated hardware that runs in your environment.',
              },
              {
                title: 'Open Standards',
                description:
                  'We build on ROS2, open protocols, and documented APIs. You own your system — no vendor lock-in, no black boxes.',
              },
              {
                title: 'Transparent Process',
                description:
                  'Weekly demos, shared Git repos, and real-time dashboards. You see exactly what we\'re building and can steer the direction at any point.',
              },
              {
                title: 'Pragmatic AI',
                description:
                  'We apply AI where it creates real value — not because it\'s trendy. If a simple sensor solves the problem, we\'ll tell you that too.',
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
