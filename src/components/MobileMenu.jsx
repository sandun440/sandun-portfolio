import { useEffect } from "react";
import { FaDownload, FaTimes, FaGithub, FaLinkedin } from "react-icons/fa";
import mobileCv from "/SandunSameera_CV.pdf";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navItems = [
    { href: "#home", label: "Home", number: "01" },
    { href: "#projects", label: "Projects", number: "02" },
    { href: "#education-process", label: "Skills & Process", number: "03" },
    { href: "#contact", label: "Contact", number: "04" },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <div
      className={`fixed inset-0 w-full h-screen z-50 transition-all duration-500 ease-in-out ${
        menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Dark backdrop with crimson ambient glow */}
      <div className="absolute inset-0 bg-[#070709]/95 backdrop-blur-2xl">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-red-800/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative h-full flex flex-col justify-between p-6 sm:p-10 max-w-lg mx-auto z-10">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="font-bebas text-2xl tracking-wider text-white">
            SANDUN <span className="text-red-600">SAMEERA</span>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-500 transition-colors"
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="space-y-6 my-auto">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="group flex items-center justify-between py-2 border-b border-white/5 hover:border-red-500/40 transition-colors"
            >
              <span className="font-bebas text-3xl sm:text-4xl text-gray-300 group-hover:text-white group-hover:translate-x-2 transition-all">
                {item.label}
              </span>
              <span className="font-mono text-xs text-red-500 font-bold">
                {item.number}
              </span>
            </a>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <a
            href={mobileCv}
            download="Sandun_Sameera_CV.pdf"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-red-500/40 text-red-400 font-semibold uppercase tracking-wider text-xs hover:bg-red-600 hover:text-white transition-all"
          >
            <FaDownload />
            <span>Download Resume</span>
          </a>

          <div className="flex items-center justify-center gap-6 pt-2">
            <a
              href="https://github.com/sandun440"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaGithub className="text-xl" />
            </a>
            <a
              href="https://linkedin.com/in/sandun-sameera250"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaLinkedin className="text-xl" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
