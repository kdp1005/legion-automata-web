const SERVICES = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    title: 'Autonomous Systems',
    description:
      'End-to-end deployment of autonomous mobile robots (AMRs) with ROS2-based navigation, SLAM mapping, and fleet management for warehouses and manufacturing floors.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    title: 'AI-Powered Vision',
    description:
      'Computer vision systems for quality inspection, object detection, and spatial reasoning — using state-of-the-art models deployed on edge hardware for real-time performance.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Control Software',
    description:
      'Custom web dashboards, real-time telemetry, and mission planning interfaces — full-stack platforms that give operators complete visibility and control over automated systems.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'System Integration',
    description:
      'Bridging the gap between shop-floor hardware and enterprise systems — PLC integration, SCADA connectivity, and seamless data pipelines from sensors to dashboards.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Digital Twins',
    description:
      'High-fidelity simulation environments mirroring your physical operations — test navigation algorithms, train AI models, and validate deployments before touching real hardware.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
    title: 'Embodied AI',
    description:
      'Voice-commanded robotic systems with natural language understanding, LLM-based task planning, and intelligent manipulation — the next generation of human-robot interaction.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="glow-line w-12" />
            <span className="text-xs font-semibold tracking-widest uppercase text-accent">
              Services
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-100 tracking-tight">
            From concept to deployment.
          </h2>
          <p className="mt-4 text-navy-400 leading-relaxed">
            We handle every layer of the automation stack — mechanical integration, 
            perception systems, control software, and the infrastructure to manage it all.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group rounded-lg border border-navy-800/60 bg-navy-900/40 p-6 hover:border-accent/30 hover:bg-navy-900/60 transition-all duration-300"
            >
              <div className="text-accent/70 group-hover:text-accent transition-colors">
                {service.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy-100">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-navy-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
