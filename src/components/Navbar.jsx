import { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";
import navBarCv from "/SandunSameera_CV.pdf";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#projects", label: "Projects" },
    { href: "#education-process", label: "Process & Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      {/* Top micro-bar inspired by reference */}
      <div className="w-full bg-[#0a0a0d] border-b border-white/5 py-2 px-4 sm:px-8 text-xs font-mono tracking-widest text-gray-400 z-50 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-bold">●</span>
            <span className="text-gray-300 font-semibold uppercase tracking-wider text-[11px] sm:text-xs">
              FULL STACK DEVELOPER &bull; SOFTWARE ENGINEER
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-emerald-400 uppercase font-medium text-[11px] sm:text-xs">
              AVAILABLE FOR FREELANCE & HIRE
            </span>
          </div>
        </div>
      </div>

      <nav
        className={`sticky top-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#070709]/90 backdrop-blur-xl border-b border-red-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            : "bg-transparent border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-2 group font-bebas text-2xl sm:text-3xl tracking-wider text-white"
            >
              <span>SANDUN</span>
              <span className="text-red-600 transition-colors group-hover:text-red-500">
                SAMEERA
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2" />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors uppercase tracking-wider text-xs"
                >
                  {item.label}
                </a>
              ))}

              <div className="h-5 w-[1px] bg-white/10 mx-2" />

              <a
                href={navBarCv}
                download="Sandun_Sameera_CV.pdf"
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-400 border border-red-500/40 rounded-lg hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.15)]"
              >
                <FaDownload className="text-xs" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="ml-2 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white bg-red-600 rounded-lg hover:bg-red-700 transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
              >
                Let's Talk
              </a>
            </div>

            {/* Hamburger for Mobile */}
            <div
              className="w-10 h-10 relative cursor-pointer z-50 md:hidden flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:border-red-500/50 transition-colors"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              <div className="relative w-5 h-5 flex flex-col justify-center items-center">
                <div
                  className={`w-5 h-0.5 bg-white transition-all duration-300 absolute ${
                    menuOpen ? "rotate-45 translate-y-0 bg-red-500" : "translate-y-[-5px]"
                  }`}
                />
                <div
                  className={`w-5 h-0.5 bg-white transition-all duration-300 absolute ${
                    menuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
                  }`}
                />
                <div
                  className={`w-5 h-0.5 bg-white transition-all duration-300 absolute ${
                    menuOpen ? "-rotate-45 translate-y-0 bg-red-500" : "translate-y-[5px]"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
