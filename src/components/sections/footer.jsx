import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaArrowUp,
  FaWhatsapp,
} from "react-icons/fa";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050507] border-t border-white/5 py-12 px-4 sm:px-6 lg:px-12 text-gray-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Branding */}
        <div className="text-center md:text-left">
          <a href="#home" className="font-bebas text-2xl tracking-wider text-white">
            SANDUN <span className="text-red-600">SAMEERA</span>
          </a>
          <p className="text-xs font-space text-gray-500 mt-1">
            &copy; {new Date().getFullYear()} Sandun Sameera. Designed & Developed with passion.
          </p>
        </div>

        {/* Center / Right Social Links */}
        <div className="flex items-center gap-3">
          {[
            {
              icon: FaGithub,
              href: "https://github.com/sandun440",
              label: "GitHub",
            },
            {
              icon: FaLinkedin,
              href: "https://linkedin.com/in/sandun-sameera250",
              label: "LinkedIn",
            },
            {
              icon: FaWhatsapp,
              href: "https://wa.me/94715764250",
              label: "WhatsApp",
            },
            {
              icon: FaFacebook,
              href: "https://facebook.com/sandun.sameera.712714",
              label: "Facebook",
            },
            {
              icon: FaInstagram,
              href: "https://instagram.com/sadun.sameera04",
              label: "Instagram",
            },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/60 hover:bg-red-600/10 hover:text-white flex items-center justify-center text-gray-400 transition-all text-sm"
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          aria-label="Back to Top"
          className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-500/30 text-red-400 hover:bg-red-600 hover:text-white transition-all flex items-center justify-center text-sm shadow-[0_0_15px_rgba(220,38,38,0.2)]"
        >
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
