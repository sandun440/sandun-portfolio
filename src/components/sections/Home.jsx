import React from "react";
import { FaGithub, FaLinkedin, FaArrowRight, FaCode, FaFolderOpen, FaAward, FaCertificate } from "react-icons/fa";
import profilePic from "../../assets/profile-cutout.png";

export const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-center overflow-hidden bg-[#070709] px-4 sm:px-6 lg:px-12 pt-6 sm:pt-10 pb-16"
    >
      {/* Subtle background ambient red glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-red-600/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-red-900/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* GIANT BACKDROP TYPOGRAPHY: "PORTFOLIO" */}
      <div className="absolute top-6 sm:top-10 left-0 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center">
        <h1 className="font-bebas text-[18vw] sm:text-[19vw] md:text-[20vw] leading-none tracking-tight font-black text-[#5a0c0c]/40 sm:text-[#6e0f0f]/45 uppercase text-center w-full whitespace-nowrap transform -translate-y-4">
          PORTFOLIO
        </h1>
      </div>

      {/* MAIN HERO CONTENT GRID */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center mt-6 sm:mt-12">
        {/* LEFT COLUMN: Name, Title & Bio */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left order-2 lg:order-1 pt-4 lg:pt-0">
          {/* Cursive "Hello, I'm" */}
          <p className="font-script text-3xl sm:text-4xl md:text-5xl text-gray-200 mb-1 tracking-wide">
            Hello, I'm
          </p>

          {/* Huge Condensed Name */}
          <h2 className="font-bebas text-6xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl text-white font-black leading-[0.88] tracking-tight uppercase">
            SANDUN <br />
            <span className="text-white">SAMEERA</span>
          </h2>

          {/* Role subtitle in red */}
          <div className="mt-4 flex items-center gap-2">
            <span className="w-6 h-[2px] bg-red-600 inline-block" />
            <span className="text-red-500 font-bold uppercase text-xs sm:text-sm tracking-widest font-mono">
              FULL STACK DEVELOPER &bull; SOFTWARE ENGINEER
            </span>
          </div>

          {/* Short Bio */}
          <p className="mt-4 text-gray-300 text-sm sm:text-base leading-relaxed max-w-md font-space">
            Software Engineering undergraduate at <span className="text-red-400 font-medium">The Open University of Sri Lanka</span>. I design and build high-performance, user-focused web applications with modern architecture and clean code.
          </p>

          {/* Available Worldwide Tag */}
          <div className="mt-5 flex items-center gap-2 text-xs font-mono text-gray-400">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="uppercase tracking-widest text-[11px] sm:text-xs text-gray-300">
              AVAILABLE WORLDWIDE &bull; REMOTE / HYBRID
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs rounded-lg transition-all duration-300 shadow-[0_0_25px_rgba(220,38,38,0.45)] hover:scale-105"
            >
              <span>View Selected Projects</span>
              <FaArrowRight className="text-xs" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-gray-200 border border-white/15 hover:border-red-500/50 font-bold uppercase tracking-wider text-xs rounded-lg transition-all duration-300"
            >
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4 text-gray-400">
            <span className="text-xs uppercase font-mono tracking-widest text-gray-500">
              Connect:
            </span>
            <a
              href="https://github.com/sandun440"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-red-500/60 hover:bg-red-600/10 transition-all"
            >
              <FaGithub className="text-base" />
            </a>
            <a
              href="https://linkedin.com/in/sandun-sameera250"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-red-500/60 hover:bg-red-600/10 transition-all"
            >
              <FaLinkedin className="text-base" />
            </a>
          </div>
        </div>

        {/* CENTER COLUMN: Real Transparent Cutout Overlapping PORTFOLIO (100% Matching Sample Poster) */}
        <div className="lg:col-span-4 flex justify-center items-end order-1 lg:order-2 relative self-end">
          <div className="relative w-80 sm:w-96 md:w-[420px] lg:w-[460px] group flex flex-col items-center">
            {/* Ambient backlight crimson aura radiating behind the cutout */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-80 h-72 sm:h-80 bg-red-600/35 rounded-full blur-[90px] pointer-events-none transform group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-800/25 rounded-full blur-[70px] pointer-events-none" />

            {/* The Real Transparent Cutout Image - Free-floating, overlapping the giant PORTFOLIO letters */}
            <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]">
              <img
                src={profilePic}
                alt="Sandun Sameera"
                className="w-full h-auto max-h-[580px] lg:max-h-[640px] object-contain object-bottom filter contrast-[1.05] brightness-[1.02] drop-shadow-[0_20px_45px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
              />

              {/* Bottom fade dissolving naturally into solid #070709 background */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070709] via-[#070709]/75 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sparkle Quote & Stats Stack */}
        <div className="lg:col-span-3 flex flex-col justify-between h-full order-3 space-y-8 lg:pl-4">
          {/* Quote & Sparkle */}
          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-2 right-2 text-red-500 text-lg">✦</div>
            <p className="text-gray-300 text-xs sm:text-sm font-space leading-relaxed italic">
              "Turning complex engineering challenges into powerful, elegant digital experiences."
            </p>
          </div>

          {/* Stats List (Matching Image Format) */}
          <div className="space-y-4">
            {/* Stat 1 */}
            <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 flex-shrink-0">
                <FaCode className="text-lg" />
              </div>
              <div>
                <h4 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider leading-none">
                  2+
                </h4>
                <p className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
                  Years Experience
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 flex-shrink-0">
                <FaFolderOpen className="text-lg" />
              </div>
              <div>
                <h4 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider leading-none">
                  8+
                </h4>
                <p className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
                  Projects Completed
                </p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 flex-shrink-0">
                <FaAward className="text-lg" />
              </div>
              <div>
                <h4 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider leading-none">
                  3+
                </h4>
                <p className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
                  Certifications
                </p>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 flex-shrink-0">
                <FaCertificate className="text-lg" />
              </div>
              <div>
                <h4 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider leading-none">
                  100%
                </h4>
                <p className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
                  Commitment to Quality
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
