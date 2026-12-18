
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function Footer() {
  const links = [
    { name: "Home", path: "/" },
    { name: "Fleet", path: "/fleet" },
    { name: "Live Console", path: "/console" },
    { name: "Systems", path: "/systems" },
    { name: "Deploy", path: "/deploy" },
  ];

  return (
    <footer className="border-t border-white/15 bg-black">
      <div className="mx-auto max-w-360 px-5 py-12 md:px-10">

        <div className="flex flex-col justify-between gap-10 md:flex-row">

          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center border border-white">
                <div className="h-4 w-4 rotate-45 border-2 border-red-500" />
              </div>

              <span className="text-xl font-extrabold text-white tracking-widest">
                DAMI<span className="text-red-500">BOT</span>
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-neutral-500">
              Engineering intelligent machines for a world that never
              stops moving. Explore the future of robotics and
              autonomous systems with DAMIBOT.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-white">
              Navigation
            </h3>

            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center gap-2 text-sm text-neutral-500 transition hover:text-red-500"
                >
                  {link.name}
                  <ArrowUpRight size={12} />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-white">
              Connect
            </h3>

            <p className="text-sm text-neutral-500">
              Robotics & Autonomous Systems
            </p>

            <Link
              to="/deploy"
              className="mt-5 inline-flex items-center gap-2 border border-white/20 px-4 py-3 text-xs font-bold uppercase text-white transition hover:border-red-500 hover:text-red-500"
            >
              Contact Engineering
              <ArrowUpRight size={14} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-[10px] text-neutral-600 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} DAMIBOT. All rights reserved.</p>

          <p className="font-mono tracking-widest">
            BUILT FOR AUTONOMY. ENGINEERED FOR THE FUTURE.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
