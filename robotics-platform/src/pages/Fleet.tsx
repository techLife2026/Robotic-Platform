
import { useState } from "react";
import {
  Activity,
  Battery,
  Bot,
  Search,
  Wifi,
  WifiOff,
  ArrowUpRight,
} from "lucide-react";

type Robot = {
  id: string;
  name: string;
  type: string;
  status: "Online" | "Offline";
  battery: number;
  mission: string;
};

const robots: Robot[] = [
  {
    id: "DB-001",
    name: "Atlas Unit",
    type: "Humanoid Robot",
    status: "Online",
    battery: 94,
    mission: "Navigation Testing",
  },
  {
    id: "DB-002",
    name: "Scout Drone",
    type: "Autonomous Drone",
    status: "Online",
    battery: 78,
    mission: "Aerial Mapping",
  },
  {
    id: "DB-003",
    name: "Titan Rover",
    type: "Mobile Robot",
    status: "Offline",
    battery: 32,
    mission: "Maintenance",
  },
  {
    id: "DB-004",
    name: "Sentinel Unit",
    type: "Security Robot",
    status: "Online",
    battery: 86,
    mission: "Perimeter Monitoring",
  },
  {
    id: "DB-005",
    name: "Nova Assistant",
    type: "Service Robot",
    status: "Offline",
    battery: 45,
    mission: "Standby",
  },
  {
    id: "DB-006",
    name: "Aero Unit",
    type: "Autonomous Drone",
    status: "Online",
    battery: 67,
    mission: "Environmental Scanning",
  },
];

function Fleet() {
  const [filter, setFilter] = useState<
    "All" | "Online" | "Offline"
  >("All");

  const [search, setSearch] = useState("");

  const filteredRobots = robots.filter((robot) => {
    const matchesFilter =
      filter === "All" || robot.status === filter;

    const matchesSearch =
      robot.name.toLowerCase().includes(search.toLowerCase()) ||
      robot.id.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const onlineCount = robots.filter(
    (robot) => robot.status === "Online"
  ).length;

  const offlineCount = robots.filter(
    (robot) => robot.status === "Offline"
  ).length;

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-360 px-4 py-16 md:px-8 lg:px-12">

        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              / Robotics Management
            </p>

            <h1 className="mt-5 text-4xl font-bold md:text-6xl">
              Robot Fleet
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-neutral-400">
              Monitor robotic units, inspect their status, and manage
              autonomous operations from one central platform.
            </p>
          </div>

          <div className="flex items-center gap-3 border border-white/10 px-5 py-4">
            <Activity className="text-red-500" size={20} />
            <div>
              <p className="font-mono text-xs uppercase text-neutral-500">
                Fleet Status
              </p>
              <p className="mt-1 text-sm font-bold">
                Demonstration Mode
              </p>
            </div>
          </div>

        </div>

        {/* FLEET STATISTICS */}
        <div className="my-10 grid grid-cols-1 gap-5 sm:grid-cols-3">

          <div className="border border-white/10 bg-[#080808] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Total Units
            </p>
            <h2 className="mt-4 text-4xl font-bold">
              {robots.length.toString().padStart(2, "0")}
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Registered robots
            </p>
          </div>

          <div className="border border-white/10 bg-[#080808] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Online Units
            </p>
            <h2 className="mt-4 text-4xl font-bold text-red-500">
              {onlineCount.toString().padStart(2, "0")}
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Available in demo data
            </p>
          </div>

          <div className="border border-white/10 bg-[#080808] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Offline Units
            </p>
            <h2 className="mt-4 text-4xl font-bold">
              {offlineCount.toString().padStart(2, "0")}
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Currently unavailable
            </p>
          </div>

        </div>

        {/* SEARCH AND FILTERS */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div className="relative w-full md:max-w-sm">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search robot name or ID..."
              className="w-full border border-white/10 bg-[#080808] py-4 pl-12 pr-4 text-sm outline-none transition focus:border-red-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "Online", "Offline"] as const).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-5 py-3 text-xs font-bold uppercase tracking-widest transition ${
                  filter === item
                    ? "bg-red-600 text-white"
                    : "border border-white/10 text-neutral-400 hover:border-red-500"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

        </div>

        {/* ROBOT GRID */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredRobots.map((robot) => (
            <div
              key={robot.id}
              className="border border-white/10 bg-[#080808] p-6 transition hover:border-red-500/50"
            >

              <div className="flex items-start justify-between">

                <div className="flex h-14 w-14 items-center justify-center border border-white/10 bg-black">
                  <Bot size={30} className="text-red-500" />
                </div>

                <div
                  className={`flex items-center gap-2 border px-3 py-2 text-xs font-mono uppercase ${
                    robot.status === "Online"
                      ? "border-red-500/30 text-red-500"
                      : "border-white/10 text-neutral-500"
                  }`}
                >
                  {robot.status === "Online" ? (
                    <Wifi size={14} />
                  ) : (
                    <WifiOff size={14} />
                  )}

                  {robot.status}
                </div>

              </div>

              <div className="mt-7">
                <p className="font-mono text-xs tracking-widest text-neutral-600">
                  {robot.id}
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {robot.name}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {robot.type}
                </p>
              </div>

              {/* BATTERY */}
              <div className="mt-8 border-t border-white/10 pt-6">

                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-neutral-400">
                    <Battery size={17} />
                    Battery Level
                  </div>

                  <span className="font-mono text-sm">
                    {robot.battery}%
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden bg-white/10">
                  <div
                    className={`h-full ${
                      robot.battery < 40
                        ? "bg-red-700"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${robot.battery}%` }}
                  />
                </div>

              </div>

              {/* CURRENT MISSION */}
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">

                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neutral-600">
                    Current Mission
                  </p>

                  <p className="mt-2 text-sm text-neutral-300">
                    {robot.mission}
                  </p>
                </div>

                <ArrowUpRight size={20} className="text-neutral-500" />

              </div>

            </div>
          ))}

        </div>

        {/* EMPTY SEARCH RESULT */}
        {filteredRobots.length === 0 && (
          <div className="border border-white/10 py-20 text-center">
            <Bot size={40} className="mx-auto text-neutral-600" />

            <h3 className="mt-5 text-xl font-bold">
              No robots found
            </h3>

            <p className="mt-2 text-sm text-neutral-500">
              Try another search term or change the status filter.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}

export default Fleet;
