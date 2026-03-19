const TECH_STACK = [
  {
    category: 'Robotics',
    items: ['ROS2 Humble/Iron', 'Nav2 Navigation', 'slam_toolbox', 'Gazebo Simulation', 'MoveIt2', 'MuJoCo'],
  },
  {
    category: 'AI / ML',
    items: ['OpenAI Whisper', 'GroundingDINO', 'YOLOv8', 'LLM Task Planning', 'Reinforcement Learning', 'OpenVLA'],
  },
  {
    category: 'Software',
    items: ['Python / C++', 'React / TypeScript', 'FastAPI', 'PostgreSQL', 'Docker / K8s', 'WebSocket / gRPC'],
  },
  {
    category: 'Hardware',
    items: ['Raspberry Pi 5', 'NVIDIA Jetson', 'Hailo AI Accelerator', 'LIDAR / IMU Sensors', 'Depth Cameras', 'Industrial PLCs'],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We audit your current operations, identify automation opportunities, and quantify the ROI of each potential project.',
  },
  {
    step: '02',
    title: 'Architecture',
    description: 'System design, technology selection, and simulation — validating the solution in a digital twin before any hardware is ordered.',
  },
  {
    step: '03',
    title: 'Build & Test',
    description: 'Iterative development with continuous hardware-in-the-loop testing. You see progress every week, not after six months.',
  },
  {
    step: '04',
    title: 'Deploy & Support',
    description: 'On-site deployment, operator training, and ongoing monitoring. We build dashboards that give you full visibility into system health.',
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
