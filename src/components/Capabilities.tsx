const TECH_STACK = [
  {
    category: 'Industrial Hardware',
    items: ['FANUC / UR / ABB Arms', 'Allen-Bradley PLCs', 'Siemens S7 / TIA Portal', 'Beckhoff TwinCAT', 'Pneumatics & Actuators', 'Safety Systems (PLe/SIL)'],
  },
  {
    category: 'AI & Vision',
    items: ['OpenCV / Halcon', 'Deep Learning (PyTorch)', 'Defect Detection Models', 'OCR & Barcode Reading', 'Edge Inference (Jetson)', '3D Point Cloud Processing'],
  },
  {
    category: 'Software',
    items: ['Python / C++', 'React / TypeScript', 'FastAPI / Flask', 'PostgreSQL / InfluxDB', 'Docker Deployment', 'OPC-UA / Modbus / MQTT'],
  },
  {
    category: 'Robotics',
    items: ['ROS2 Humble/Iron', 'Nav2 Navigation', 'MoveIt2 Motion Planning', 'Gazebo Simulation', 'SLAM Mapping', 'Fleet Management'],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We walk your floor, study your process, and identify where automation eliminates bottlenecks — with a clear ROI estimate before any engineering begins.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Mechanical concepts, controls architecture, and software specs — reviewed with your team so there are no surprises. Simulation where it makes sense.',
  },
  {
    step: '03',
    title: 'Build & Test',
    description: 'Fabrication, wiring, programming, and bench testing at our facility. You get weekly updates and video demos as the system comes together.',
  },
  {
    step: '04',
    title: 'Install & Support',
    description: 'On-site installation, commissioning, and operator training. We stay until your team runs it confidently — and provide ongoing support after handoff.',
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-24 md:py-32 border-t border-navy-800/40">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="glow-line w-12" />
            <span className="text-xs font-semibold tracking-widest uppercase text-accent">
              Capabilities
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-100 tracking-tight">
            Built on proven technology.
          </h2>
          <p className="mt-4 text-navy-400 leading-relaxed">
            We work with industry-standard tools and emerging AI frameworks — 
            selecting the right technology for each problem, not forcing a one-size-fits-all solution.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((group) => (
            <div key={group.category} className="rounded-lg border border-navy-800/60 bg-navy-900/30 p-5">
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-navy-300">
                    <div className="h-1 w-1 rounded-full bg-accent/50 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold text-navy-100 mb-12">How We Work</h3>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="relative">
                <div className="text-5xl font-black text-navy-800/60 select-none">{step.step}</div>
                <h4 className="mt-2 text-lg font-semibold text-navy-100">{step.title}</h4>
                <p className="mt-2 text-sm text-navy-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
