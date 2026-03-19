const SERVICES = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    title: 'Robot Arm Workcells',
    description:
      'End-to-end design and deployment of robotic arm workcells — pick-and-place, palletizing, machine tending, and assembly. We handle path programming, end-of-arm tooling selection, and safety integration.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'PLC & Controls',
    description:
      'PLC programming, HMI development, and SCADA system design — from standalone machine control to full production line integration. Allen-Bradley, Siemens, and Beckhoff platforms.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Benchtop Equipment',
    description:
      'Custom semi-automated benchtop fixtures and test stations — designed for your specific process. From concept through mechanical design, wiring, and commissioning at your facility.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    title: 'AI Vision & Inspection',
    description:
      'Machine vision systems for quality inspection, defect detection, and part verification — powered by deep learning models running on edge hardware for real-time, in-line performance.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Production Software',
    description:
      'Custom dashboards, OEE tracking, and data pipelines from your shop floor to your front office — built in Python with real-time telemetry, alerts, and reporting you actually use.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Autonomous Mobile Robots',
    description:
      'ROS2-based autonomous navigation for material transport — SLAM mapping, fleet management, and web-based mission control for warehouses and manufacturing floors.',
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
            From floor study to factory floor.
          </h2>
          <p className="mt-4 text-navy-400 leading-relaxed">
            We design, build, and commission automation systems — from robot arm workcells
            and PLC-controlled lines to AI-powered inspection stations and custom fixtures.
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
