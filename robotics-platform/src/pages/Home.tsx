import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Cpu,
  Network,
  Radio,
  ArrowUpRight,
  Crosshair,
  ShieldCheck,
  Zap,
} from "lucide-react";

import RobotVisual from "../components/RobotVisual";

function Home() {
  const [preview, setPreview] = useState<"network" | "hardware">("network");

  return (
    <main className="bg-black text-white">
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto grid max-w-360 items-center gap-12 px-4 py-24 md:grid-cols-2 md:px-8 lg:px-12 lg:py-32">
          <div>
            <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
              Robotics & Autonomous Systems
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Intelligence in motion.
              <span className="block text-red-500">
                Control without limits.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-neutral-400 md:text-lg">
              Engineering intelligent machines and autonomous systems designed
              to understand, interact with, and transform the physical world.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/console"
                className="flex items-center gap-3 bg-red-600 px-6 py-4 text-sm font-bold uppercase tracking-wider transition hover:bg-red-700"
              >
                Launch Live Console
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/systems"
                className="flex items-center gap-3 border border-white/20 px-6 py-4 text-sm font-bold uppercase tracking-wider transition hover:border-red-500"
              >
                Explore Systems
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-neutral-500">
              <span className="h-px w-12 bg-red-500" />
              Built for the next generation
            </div>
          </div>

          <div className="min-w-0">
            <RobotVisual />
          </div>
        </div>
      </section>

      {/* SECTION 2: METRICS */}
      <section className="border-b border-white/10 bg-[#080808]">
        <div className="mx-auto grid max-w-360 grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4 md:px-8 lg:px-12">
          {[
            { value: "99.9%", label: "System Reliability" },
            { value: "<12ms", label: "Response Latency" },
            { value: "24/7", label: "System Monitoring" },
            { value: "08", label: "Active Units" },
          ].map((item) => (
            <div key={item.label}>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                {item.value}
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-neutral-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: CAPABILITIES */}
      <section className="mx-auto max-w-360 px-4 py-24 md:px-8 lg:px-12">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            / Core Capabilities
          </p>

          <h2 className="mt-5 max-w-2xl text-4xl font-bold md:text-5xl">
            Engineering beyond the ordinary.
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-neutral-400">
            Our technology connects intelligent software with advanced robotic
            hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="group border border-white/10 bg-[#080808] p-8 transition hover:border-red-500/60">
            <Network size={32} className="text-red-500" />

            <h3 className="mt-8 text-xl font-bold">Autonomous Navigation</h3>

            <p className="mt-4 leading-7 text-neutral-400">
              Intelligent navigation systems that help machines understand their
              environment and move with precision.
            </p>

            <div className="mt-8 font-mono text-xs uppercase tracking-widest text-neutral-600">
              01 / Navigation
            </div>
          </div>

          <div className="group border border-white/10 bg-[#080808] p-8 transition hover:border-red-500/60">
            <Activity size={32} className="text-red-500" />

            <h3 className="mt-8 text-xl font-bold">Real-Time Telemetry</h3>

            <p className="mt-4 leading-7 text-neutral-400">
              Monitor system performance, sensor readings, and machine activity
              through a unified control interface.
            </p>

            <div className="mt-8 font-mono text-xs uppercase tracking-widest text-neutral-600">
              02 / Monitoring
            </div>
          </div>

          <div className="group border border-white/10 bg-[#080808] p-8 transition hover:border-red-500/60">
            <Cpu size={32} className="text-red-500" />

            <h3 className="mt-8 text-xl font-bold">Fleet Orchestration</h3>

            <p className="mt-4 leading-7 text-neutral-400">
              Coordinate multiple robotic units, manage missions, and organize
              autonomous operations.
            </p>

            <div className="mt-8 font-mono text-xs uppercase tracking-widest text-neutral-600">
              03 / Coordination
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SYSTEM ARCHITECTURE */}
      <section className="border-y border-white/10 bg-[#080808]">
        <div className="mx-auto max-w-360 px-4 py-24 md:px-8 lg:px-12">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              / System Architecture
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Inside the intelligence.
            </h2>
          </div>

          <div className="mb-8 flex flex-wrap gap-3">
            <button
              onClick={() => setPreview("network")}
              className={`px-5 py-3 font-mono text-xs uppercase tracking-widest transition ${
                preview === "network"
                  ? "bg-red-600 text-white"
                  : "border border-white/10 text-neutral-400 hover:border-red-500"
              }`}
            >
              Network View
            </button>

            <button
              onClick={() => setPreview("hardware")}
              className={`px-5 py-3 font-mono text-xs uppercase tracking-widest transition ${
                preview === "hardware"
                  ? "bg-red-600 text-white"
                  : "border border-white/10 text-neutral-400 hover:border-red-500"
              }`}
            >
              Hardware View
            </button>
          </div>

          <div className="border border-white/10 bg-black p-6 md:p-10">
            {preview === "network" ? (
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-3">
                <div className="border border-white/10 p-8 text-center">
                  <Network className="mx-auto text-red-500" size={30} />
                  <h3 className="mt-4 font-bold">User Interface</h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    Control Dashboard
                  </p>
                </div>

                <div className="border border-red-500/40 p-8 text-center">
                  <Radio className="mx-auto text-red-500" size={30} />
                  <h3 className="mt-4 font-bold">Communication Layer</h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    WebSocket / ROS 2
                  </p>
                </div>

                <div className="border border-white/10 p-8 text-center">
                  <Cpu className="mx-auto text-red-500" size={30} />
                  <h3 className="mt-4 font-bold">Robot Hardware</h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    Sensors & Controllers
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    icon: Crosshair,
                    name: "LIDAR",
                    detail: "Environment Mapping",
                  },
                  { icon: Activity, name: "IMU", detail: "Motion Detection" },
                  {
                    icon: Zap,
                    name: "Motor Control",
                    detail: "Movement Systems",
                  },
                  {
                    icon: ShieldCheck,
                    name: "Edge CPU",
                    detail: "Local Processing",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.name} className="border border-white/10 p-8">
                      <Icon size={30} className="text-red-500" />
                      <h3 className="mt-5 font-bold">{item.name}</h3>
                      <p className="mt-2 text-sm text-neutral-500">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <p className="mt-5 font-mono text-xs text-neutral-600">
            SYSTEM ARCHITECTURE / INTERACTIVE PREVIEW
          </p>
        </div>
      </section>

      {/* SECTION 5: DEPLOYMENT CTA */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-360 px-4 py-28 text-center md:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            / Start Building
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Ready to bring intelligent machines to life?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-neutral-400">
            Connect with our engineering team and explore the possibilities of
            robotics and autonomous technology.
          </p>

          <Link
            to="/deploy"
            className="mx-auto mt-10 inline-flex items-center gap-3 bg-red-600 px-8 py-5 text-sm font-bold uppercase tracking-widest transition hover:bg-red-700"
          >
            Start a Deployment
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
