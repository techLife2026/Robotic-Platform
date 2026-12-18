
import { Activity, Crosshair, Cpu } from "lucide-react";

function RobotVisual() {
  return (
    <div className="relative flex min-h-112.5 items-center justify-center overflow-hidden border border-white/15 bg-[#080808] p-6">

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

      {/* Top Information */}
      <div className="absolute left-5 top-5 z-10">
        <p className="font-mono text-[10px] tracking-widest text-neutral-500">
          DAMIBOT / UNIT 001
        </p>
        <p className="mt-2 flex items-center gap-2 text-[10px] text-red-500">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          SYSTEM ONLINE
        </p>
      </div>

      {/* Robot Illustration */}
      <div className="relative z-10">
        <svg
          viewBox="0 0 300 400"
          className="h-87.5 w-full max-w-75"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
        >
          {/* Head */}
          <path d="M115 55 L150 35 L185 55 L190 105 L175 125 L125 125 L110 105 Z" />

          {/* Eyes */}
          <path d="M125 80 H145" stroke="#EF4444" strokeWidth="3" />
          <path d="M155 80 H175" stroke="#EF4444" strokeWidth="3" />

          {/* Neck */}
          <path d="M135 125 V140 H165 V125" />

          {/* Body */}
          <path d="M125 140 L95 160 L100 245 L200 245 L205 160 L175 140 Z" />

          {/* Chest */}
          <circle cx="150" cy="185" r="15" stroke="#EF4444" />
          <circle cx="150" cy="185" r="5" fill="#EF4444" />

          <path d="M115 220 H185" />
          <path d="M150 140 V245" opacity="0.5" />

          {/* Arms */}
          <path d="M95 165 L65 180 L55 245 L75 250 L100 205" />
          <path d="M205 165 L235 180 L245 245 L225 250 L200 205" />

          {/* Legs */}
          <path d="M110 245 L105 310 L115 365 H140 L145 275" />
          <path d="M190 245 L195 310 L185 365 H160 L155 275" />

          {/* Feet */}
          <path d="M115 365 L105 380 H145 L140 365" />
          <path d="M160 365 L155 380 H195 L185 365" />

          {/* Technical Details */}
          <path d="M110 55 H75 V85" stroke="#EF4444" opacity="0.7" />
          <path d="M190 55 H225 V85" stroke="#EF4444" opacity="0.7" />

          <circle cx="75" cy="85" r="3" fill="#EF4444" />
          <circle cx="225" cy="85" r="3" fill="#EF4444" />
        </svg>
      </div>

      {/* Bottom Information */}
      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">

        <div className="space-y-2">
          <p className="font-mono text-[9px] text-neutral-500">
            MODEL / DB-01
          </p>

          <p className="text-sm font-bold text-white">
            Autonomous Unit
          </p>
        </div>

        <div className="flex gap-4 text-neutral-500">
          <Activity size={18} />
          <Crosshair size={18} />
          <Cpu size={18} />
        </div>

      </div>
    </div>
  );
}

export default RobotVisual;
