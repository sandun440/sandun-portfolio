import React from "react";
import { 
  FaGraduationCap, 
  FaCertificate, 
  FaSearch, 
  FaLightbulb, 
  FaPencilAlt, 
  FaCode, 
  FaPaperPlane,
  FaExternalLinkAlt
} from "react-icons/fa";

export const About = () => {
  const educationList = [
    {
      title: "B.Sc. (Hons) in Software Engineering",
      institution: "The Open University of Sri Lanka - Nawala",
      period: "2023 – Present",
      status: "Undergraduate",
    },
    {
      title: "Full-Stack Web Development (MERN)",
      institution: "SKYREK Academy",
      period: "2023 – 2024",
      status: "Certified",
      verifyUrl: "https://certificate.skyrek.com/certifcates/completion/z2do8ktmAlAb",
    },
    {
      title: "Frontend Web Development",
      institution: "Faculty of IT, University of Moratuwa",
      period: "2026",
      status: "Completed",
      verifyUrl: "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    },
    {
      title: "Web Design for Beginners",
      institution: "Faculty of IT, University of Moratuwa",
      period: "2024",
      status: "Completed",
      verifyUrl: "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    },
  ];

  const skillChips = [
    "REACT",
    "NEXT.JS",
    "NODE.JS",
    "EXPRESS.JS",
    "MONGODB",
    "TAILWIND CSS",
    "JAVASCRIPT (ES6+)",
    "HTML5 / CSS3",
    "PYTHON",
    "PHP",
    "REST APIS",
    "GIT & GITHUB",
    "VITE",
    "RESPONSIVE UI/UX",
  ];

  const workProcessSteps = [
    {
      step: "01",
      icon: <FaSearch className="text-xs text-red-500" />,
      title: "DISCOVER",
      desc: "Understanding project goals, client vision, user audience, and technical scope.",
    },
    {
      step: "02",
      icon: <FaLightbulb className="text-xs text-red-500" />,
      title: "IDEATE",
      desc: "Planning system architecture, database modeling, and interactive wireframing.",
    },
    {
      step: "03",
      icon: <FaPencilAlt className="text-xs text-red-500" />,
      title: "DESIGN",
      desc: "Crafting modern, accessible, and high-impact UI with focus on seamless experience.",
    },
    {
      step: "04",
      icon: <FaCode className="text-xs text-red-500" />,
      title: "DEVELOP",
      desc: "Building fast, scalable, and responsive frontend interfaces with secure backend APIs.",
    },
    {
      step: "05",
      icon: <FaPaperPlane className="text-xs text-red-500" />,
      title: "DELIVER",
      desc: "Comprehensive testing, speed optimization, and deployment with ongoing support.",
    },
  ];

  return (
    <section id="education-process" className="py-20 sm:py-28 bg-[#070709] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* 3-COLUMN EDITORIAL GRID MATCHING REFERENCE IMAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* COLUMN 1: EDUCATION & SKILLS (4 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider uppercase mb-6 flex items-center gap-3">
                <span>EDUCATION & SKILLS</span>
              </h2>

              {/* Sub-header: EDUCATION */}
              <div className="mb-6">
                <span className="text-red-500 font-mono text-xs font-bold uppercase tracking-widest block mb-4">
                  EDUCATION & CERTIFICATIONS
                </span>

                <div className="space-y-4">
                  {educationList.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-all group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-white text-sm font-semibold group-hover:text-red-400 transition-colors font-space">
                          {item.title}
                        </h4>
                        <span className="text-[10px] font-mono text-gray-400 whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 font-space">
                        {item.institution}
                      </p>

                      {item.verifyUrl && (
                        <a
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-red-400/80 hover:text-red-400 mt-2 transition-colors"
                        >
                          <span>Verify Certificate</span>
                          <FaExternalLinkAlt className="text-[9px]" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-header: SKILLS CHIPS */}
              <div>
                <span className="text-red-500 font-mono text-xs font-bold uppercase tracking-widest block mb-4">
                  TECHNICAL SKILLS
                </span>

                <div className="flex flex-wrap gap-2">
                  {skillChips.map((skill, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-[#0e0d12] border border-white/10 hover:border-red-500/50 hover:bg-red-950/20 text-gray-300 hover:text-white text-xs font-mono tracking-wider uppercase transition-all duration-300"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: WORK PROCESS (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider uppercase mb-6">
              WORK PROCESS
            </h2>

            {/* Vertical Stepper Timeline */}
            <div className="relative pl-8 space-y-6 sm:space-y-8 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-[1px] before:bg-gradient-to-b before:from-red-600 before:via-red-800 before:to-transparent">
              {workProcessSteps.map((stepItem, idx) => (
                <div key={idx} className="relative group">
                  {/* Step Marker Badge */}
                  <div className="absolute -left-[31px] top-0 w-8 h-8 rounded-full bg-[#0d0c11] border border-red-500/60 group-hover:border-red-500 flex items-center justify-center shadow-[0_0_12px_rgba(220,38,38,0.3)] transition-all">
                    {stepItem.icon}
                  </div>

                  {/* Step Content */}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-red-500">
                        {stepItem.step}
                      </span>
                      <h4 className="font-bebas text-xl text-white tracking-wide uppercase group-hover:text-red-400 transition-colors">
                        {stepItem.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1 font-space leading-relaxed">
                      {stepItem.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 3: DEEP CRIMSON QUOTE & COLLABORATION CARD (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="h-full bg-gradient-to-b from-[#7f1d1d] via-[#551313] to-[#250808] border border-red-500/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_15px_40px_rgba(220,38,38,0.25)] relative overflow-hidden">
              {/* Subtle background glow & grain */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-500/20 rounded-full blur-3xl pointer-events-none" />

              {/* Big Quote Symbol */}
              <div>
                <span className="font-serif text-6xl sm:text-7xl text-red-300/80 leading-none select-none">
                  “
                </span>
                <p className="text-white text-base sm:text-lg font-space font-medium leading-relaxed mt-2">
                  Good software is not just how it looks, but how reliably, securely, and smoothly it works.
                </p>
              </div>

              {/* Handwritten Signature & Bottom Note */}
              <div className="mt-10 pt-6 border-t border-red-400/20">
                <p className="font-script text-4xl sm:text-5xl text-red-100 tracking-wide">
                  Sandun
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-200/80">
                    LET'S CREATE SOMETHING GREAT TOGETHER.
                  </span>
                  <span className="text-red-300 font-bold text-sm">✦</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
