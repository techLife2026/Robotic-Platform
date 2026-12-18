
import { useState } from "react";
import {
  Activity,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Battery,
  Cpu,
  Radio,
  ShieldAlert,
  Wifi,
  Power,
} from "lucide-react";

import RobotVisual from "../components/RobotVisual";

function Console() {
  const [isConnected, setIsConnected] = useState(true);
  const [isStopped, setIsStopped] = useState(false);
  const [lastCommand, setLastCommand] = useState("SYSTEM READY");

  const sendCommand = (command: string) => {
    if (isStopped) return;
    setLastCommand(command);
  };

  const emergencyStop = () => {
    setIsStopped(true);
    setLastCommand("EMERGENCY STOP ACTIVATED");
  };

  const resetSystem = () => {
    setIsStopped(false);
    setLastCommand("SYSTEM RESET");
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-360 px-4 py-16 md:px-8 lg:px-12">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              / Operations Center
            </p>

            <h1 className="mt-5 text-4xl font-bold md:text-6xl">
              Live Console
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-neutral-400">
              Monitor robot activity and test movement commands from
              the DAMIBOT control interface.
            </p>
          </div>

          <div className="flex items-center gap-3 border border-white/10 px-5 py-4">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isConnected ? "animate-pulse bg-red-500" : "bg-neutral-600"
              }`}
            />

            <div>
              <p className="font-mono text-xs uppercase text-neutral-500">
                Connection
              </p>

              <p className="mt-1 text-sm font-bold">
                {isConnected ? "Connected (Demo)" : "Disconnected"}
              </p>
            </div>
          </div>
        </div>

        {/* TELEMETRY */}
        <div className="my-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {[
            { label: "Battery", value: "87%", icon: Battery },
            { label: "CPU Usage", value: "34%", icon: Cpu },
            { label: "Signal", value: "98%", icon: Wifi },
            { label: "Response", value: "12ms", icon: Activity },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="border border-white/10 bg-[#080808] p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                    {item.label}
                  </p>

                  <Icon size={18} className="text-red-500" />
                </div>

                <h2 className="mt-5 text-3xl font-bold">
                  {item.value}
                </h2>
              </div>
            );
          })}

        </div>

        {/* MAIN CONSOLE */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* ROBOT DISPLAY */}
          <div className="border border-white/10 bg-[#080808] p-5 lg:col-span-2">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  Visual Monitor
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  Unit DB-001
                </h2>
              </div>

              <span className="border border-red-500/30 px-3 py-2 font-mono text-xs text-red-500">
                {isStopped ? "STOPPED" : "ACTIVE"}
              </span>
            </div>

            <div className="relative">
              <RobotVisual />

              {isStopped && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                  <div className="text-center">
                    <ShieldAlert
                      size={48}
                      className="mx-auto text-red-500"
                    />

                    <p className="mt-4 font-mono text-sm font-bold text-red-500">
                      EMERGENCY STOP
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <p className="font-mono text-xs text-neutral-500">
                LAST COMMAND
              </p>

              <p className="font-mono text-xs text-red-500">
                {lastCommand}
              </p>
            </div>

          </div>

          {/* CONTROL PANEL */}
          <div className="border border-white/10 bg-[#080808] p-6">

            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Movement Controls
            </p>

            <h2 className="mt-2 text-xl font-bold">
              Directional Pad
            </h2>

            <p className="mt-3 text-sm leading-6 text-neutral-500">
              Use the buttons to simulate movement commands.
            </p>

            <div className="mx-auto mt-10 grid max-w-57.5 grid-cols-3 gap-3">

              <div />

              <button
                disabled={isStopped}
                onClick={() => sendCommand("MOVE FORWARD")}
                className="flex h-16 items-center justify-center border border-white/10 bg-black transition hover:border-red-500 disabled:opacity-30"
                aria-label="Move forward"
              >
                <ArrowUp />
              </button>

              <div />

              <button
                disabled={isStopped}
                onClick={() => sendCommand("MOVE LEFT")}
                className="flex h-16 items-center justify-center border border-white/10 bg-black transition hover:border-red-500 disabled:opacity-30"
                aria-label="Move left"
              >
                <ArrowLeft />
              </button>

              <button
                disabled={isStopped}
                onClick={() => sendCommand("STOP MOVEMENT")}
                className="flex h-16 items-center justify-center border border-red-500/40 bg-red-500/10 text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-30"
                aria-label="Stop movement"
              >
                <Power />
              </button>

              <button
                disabled={isStopped}
                onClick={() => sendCommand("MOVE RIGHT")}
                className="flex h-16 items-center justify-center border border-white/10 bg-black transition hover:border-red-500 disabled:opacity-30"
                aria-label="Move right"
              >
                <ArrowRight />
              </button>

              <div />

              <button
                disabled={isStopped}
                onClick={() => sendCommand("MOVE BACKWARD")}
                className="flex h-16 items-center justify-center border border-white/10 bg-black transition hover:border-red-500 disabled:opacity-30"
                aria-label="Move backward"
              >
                <ArrowDown />
              </button>

              <div />

            </div>

            <p className="mt-6 text-center font-mono text-xs text-neutral-600">
              W / A / S / D CONTROL PREVIEW
            </p>

            {/* EMERGENCY STOP */}
            <button
              onClick={emergencyStop}
              disabled={isStopped}
              className="mt-10 flex w-full items-center justify-center gap-3 bg-red-600 py-5 text-sm font-bold uppercase tracking-widest transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShieldAlert size={20} />
              Emergency Stop
            </button>

            <button
              onClick={resetSystem}
              disabled={!isStopped}
              className="mt-3 w-full border border-white/10 py-4 text-xs font-bold uppercase tracking-widest text-neutral-400 transition hover:border-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              Reset System
            </button>

            <button
              onClick={() => setIsConnected(!isConnected)}
              className="mt-3 w-full border border-white/10 py-3 text-xs font-bold uppercase tracking-widest text-neutral-400 transition hover:border-red-500 hover:text-white"
            >
              Simulate Connection Toggle
            </button>

          </div>
        </div>

        {/* SYSTEM LOG */}
        <div className="mt-6 border border-white/10 bg-[#080808] p-6">
          <div className="flex items-center gap-3">
            <Radio size={18} className="text-red-500" />

            <h2 className="font-mono text-sm font-bold uppercase tracking-widest">
              System Activity Log
            </h2>
          </div>

          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="font-mono text-xs text-neutral-500">
              [DEMO] {lastCommand}
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Console;
