
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [show, setShow] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Fleet", path: "/fleet" },
    { name: "Live Console", path: "/console" },
    { name: "Systems", path: "/systems" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-black">
      <nav className="mx-auto flex max-w-360 items-center justify-between px-5 py-5 md:px-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-white">
            <div className="h-4 w-4 rotate-45 border-2 border-red-500" />
          </div>

          <span className="text-xl font-extrabold tracking-widest text-white">
            DAMI<span className="text-red-500">BOT</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }: { isActive: boolean }) =>
                `relative text-sm transition ${
                  isActive
                    ? "text-red-500"
                    : "text-neutral-400 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Deploy Button */}
        <Link
          to="/deploy"
          className="hidden items-center gap-2 bg-red-500 px-5 text-white py-3 text-xs font-bold uppercase transition hover:bg-red-600 md:flex"
        >
          Deploy Now
          <ArrowUpRight size={15} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setShow(!show)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {show ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {show && (
        <div className="border-t border-white/10 bg-black px-5 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setShow(false)}
                className={({ isActive }: { isActive: boolean }) =>
                  isActive
                    ? "text-red-500"
                    : "text-neutral-400 hover:text-white"
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/deploy"
              onClick={() => setShow(false)}
              className="bg-red-500 px-5 py-3 text-center text-white text-xs font-bold uppercase hover:bg-red-600"
            >
              Deploy Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
