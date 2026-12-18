
import {
  Cpu,
  Network,
  Radio,
  Scan,
  ShieldCheck,
  Activity,
  Code,
  Database,
  Zap,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const systems = [
  {
    number: "01",
    title: "Autonomous Navigation",
    description:
      "Intelligent navigation technology for understanding environments, planning routes, and avoiding obstacles.",
    icon: Scan,
    technologies: ["SLAM", "Computer Vision", "Path Planning"],
  },
  {
    number: "02",
    title: "Robotic Control",
    description:
      "Control systems designed to coordinate robotic movement, hardware operations, and automated tasks.",
    icon: Cpu,
    technologies: ["ROS 2", "Motor Control", "Embedded Systems"],
  },
  {
    number: "03",
    title: "Communication Systems",
    description:
      "Communication infrastructure connecting robotic hardware with software platforms and monitoring systems.",
    icon: Radio,
    technologies: ["WebSocket", "MQTT", "Wireless Networks"],
  },
  {
    number: "04",
    title: "Intelligent Processing",
    description:
      "Processing systems for sensor information, machine intelligence, and automated decision-making.",
    icon: Activity,
    technologies: ["AI", "Machine Learning", "Edge Computing"],
  },
];

const specifications = [
  { parameter: "Control Architecture", value: "Distributed Systems" },
  { parameter: "Robotics Framework", value: "ROS 2" },
  { parameter: "Communication", value: "WebSocket / MQTT" },
  { parameter: "Navigation", value: "SLAM / Path Planning" },
  { parameter: "Processing", value: "Edge Computing" },
  { parameter: "Interface", value: "React / TypeScript" },
];

function Systems() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-360 px-4 py-16 md:px-8 lg:px-12">

        {/* HEADER */}
        <section className="border-b border-white/10 pb-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            / Engineering Infrastructure
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Systems built for
            <span className="text-red-500"> intelligent autonomy.</span>
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-neutral-400">
            Explore the technologies, engineering architecture, and
            technical foundations behind the DAMIBOT robotics platform.
          </p>
        </section>

        {/* SYSTEM OVERVIEW */}
        <section className="py-20">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              / Core Infrastructure
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Engineering capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {systems.map((system) => {
              const Icon = system.icon;

              return (
                <div
                  key={system.number}
                  className="border border-white/10 bg-[#080808] p-8 transition hover:border-red-500/50"
                >
                  <div className="flex items-start justify-between">
                    <Icon size={32} className="text-red-500" />

                    <span className="font-mono text-sm text-neutral-600">
                      {system.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-2xl font-bold">
                    {system.title}
                  </h3>

                  <p className="mt-4 max-w-xl leading-7 text-neutral-400">
                    {system.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {system.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-white/10 px-3 py-2 font-mono text-xs text-neutral-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

          </div>
        </section>

        {/* ARCHITECTURE */}
        <section className="border-y border-white/10 bg-[#080808] py-20">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              / Technical Architecture
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              How the systems connect
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-neutral-400">
              A conceptual view of how software, communication,
              processing, and robotic hardware work together.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

            <div className="border border-white/10 bg-black p-7">
              <Code size={28} className="text-red-500" />
              <h3 className="mt-5 font-bold">User Interface</h3>
              <p className="mt-2 text-sm text-neutral-500">
                React dashboard and control interface.
              </p>
            </div>

            <div className="border border-white/10 bg-black p-7">
              <Network size={28} className="text-red-500" />
              <h3 className="mt-5 font-bold">Communication</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Data exchange and command transmission.
              </p>
            </div>

            <div className="border border-white/10 bg-black p-7">
              <Database size={28} className="text-red-500" />
              <h3 className="mt-5 font-bold">Processing Layer</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Sensor processing and system intelligence.
              </p>
            </div>

            <div className="border border-white/10 bg-black p-7">
              <Cpu size={28} className="text-red-500" />
              <h3 className="mt-5 font-bold">Robot Hardware</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Physical robots, sensors, and controllers.
              </p>
            </div>

          </div>
        </section>

        {/* SPECIFICATIONS */}
        <section className="py-20">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              / Technical Reference
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              System specifications
            </h2>
          </div>

          <div className="overflow-hidden border border-white/10">
            <div className="grid grid-cols-2 bg-[#111111] px-5 py-5 font-mono text-xs uppercase tracking-widest text-neutral-400">
              <span>Parameter</span>
              <span>Technology</span>
            </div>

            {specifications.map((specification) => (
              <div
                key={specification.parameter}
                className="grid grid-cols-2 border-t border-white/10 px-5 py-6 text-sm transition hover:bg-[#080808]"
              >
                <span className="text-neutral-400">
                  {specification.parameter}
                </span>

                <span className="font-medium text-white">
                  {specification.value}
                </span>
              </div>
            ))}

          </div>
        </section>

        {/* SECURITY */}
        <section className="border border-white/10 bg-[#080808] p-8 md:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-red-500/30">
                <ShieldCheck size={30} className="text-red-500" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  Designed with system security in mind.
                </h2>

                <p className="mt-3 max-w-2xl leading-7 text-neutral-400">
                  Secure communication, controlled access, and reliable
                  system monitoring are important foundations of
                  autonomous technology.
                </p>
              </div>
            </div>

            <Zap size={32} className="hidden text-red-500 md:block" />

          </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            / Work With Us
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-bold md:text-5xl">
            Let's engineer what comes next.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-neutral-400">
            Have a robotics project or deployment idea?
            Connect with the DAMIBOT team.
          </p>

          <Link
            to="/deploy"
            className="mt-9 inline-flex items-center gap-3 bg-red-600 px-7 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-red-700"
          >
            Contact Engineering
            <ArrowUpRight size={18} />
          </Link>
        </section>

      </div>
    </main>
  );
}

export default Systems;
