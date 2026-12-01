import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projectsData = [
    {
      id: "01",
      title: "Crystal Beauty Clare",
      category: "FULL STACK SERVICE & COMMERCE WEB APP",
      description:
        "A full-stack web application designed for Crystal Beauty Clare — a modern beauty service platform. It offers an intuitive interface for customers to explore services, purchase products, and manage appointments and user profiles.",
      tags: ["React", "Vite", "Tailwind CSS", "JavaScript", "Express.js", "MongoDB"],
      type: "fullstack",
      links: {
        live: "https://cbc-frontend-xi.vercel.app/",
        githubFrontend: "https://github.com/sandun440/cbc-frontend.git",
        githubBackend: "https://github.com/sandun440/cbc-backend.git",
      },
      previewGradient: "from-rose-950/80 via-zinc-900 to-black",
      badge: "Featured MERN Project",
    },
    {
      id: "02",
      title: "Open Study Learning Platform",
      category: "COLLABORATIVE LMS & EDUCATION SYSTEM",
      description:
        "A modern, responsive web application engineered for the Open University of Sri Lanka to provide a seamless digital learning experience. Features interactive course modules, study tracking, and collaborative resources for students and lecturers.",
      tags: ["React", "Vite", "Tailwind CSS", "JavaScript", "Express.js", "MongoDB"],
      type: "fullstack",
      links: {
        live: "https://openstudyousl.vercel.app/",
        github: "https://github.com/sandun440",
      },
      previewGradient: "from-slate-900 via-neutral-900 to-black",
      badge: "University Group Project",
    },
    {
      id: "03",
      title: "Movie Finder Web App",
      category: "REAL-TIME API DISCOVERY PLATFORM",
      description:
        "A sleek and responsive movie discovery application that interfaces with public cinema APIs to search trending movies, review ratings, explore cast details, and curate personal watchlists in real time.",
      tags: ["HTML5", "CSS3", "JavaScript", "REST API", "Responsive UI"],
      type: "frontend",
      links: {
        live: "https://sandun440.github.io/Movie-Finder/",
        github: "https://github.com/sandun440/Movie-Finder",
      },
      previewGradient: "from-red-950/60 via-zinc-950 to-black",
      badge: "API Integration",
    },
    {
      id: "04",
      title: "Environment Pollution Awareness",
      category: "INTERACTIVE ECO ADVOCACY WEBSITE",
      description:
        "An educational platform built to raise public awareness regarding environmental pollution, climate impacts, and actionable sustainable habits, featuring engaging interactive sections and community guidelines.",
      tags: ["HTML5", "CSS3", "JavaScript", "Web Design"],
      type: "frontend",
      links: {
        live: "https://sandun440.github.io/Environment_pollution/",
        github: "https://github.com/sandun440/Environment_pollution.git",
      },
      previewGradient: "from-emerald-950/50 via-zinc-950 to-black",
      badge: "University Project",
    },
    {
      id: "05",
      title: "Online Quiz System",
      category: "ROLE-BASED ASSESSMENT & QUIZ PLATFORM",
      description:
        "A full-featured online quiz and assessment engine built with PHP and MySQL. Includes role-based authentication (Student & Admin), interactive timed quizzes with auto-submit, real-time score calculation, and a comprehensive admin management panel.",
      tags: ["PHP", "MySQL", "JavaScript", "PDO", "HTML5", "CSS3"],
      type: "fullstack",
      links: {
        github: "https://github.com/sandun440/OnlineQuizSystem",
      },
      previewGradient: "from-indigo-950/70 via-zinc-900 to-black",
      badge: "PHP & MySQL System",
    },
    {
      id: "06",
      title: "SNW Art Studio",
      category: "BESPOKE FINE ART & COMMISSION PLATFORM",
      description:
        "A luxury fine art portfolio and commission management web application crafted for an independent art studio. Features dynamic galleries, custom commission intake with file uploads, 4-step live order tracking, and a comprehensive studio admin dashboard.",
      tags: ["PHP", "MySQL", "JavaScript", "PDO", "HTML5", "CSS3"],
      type: "fullstack",
      links: {
        live: "http://snwartstudio.infinityfree.io",
        github: "https://github.com/sandun440/SNW-ART-STUDIO",
      },
      previewGradient: "from-amber-950/70 via-zinc-900 to-black",
      badge: "Luxury Art Platform",
    },
    {
      id: "07",
      title: "AutoHub Car Showroom",
      category: "DEALERSHIP & VEHICLE INVENTORY MANAGEMENT",
      description:
        "A showroom operations and car dealership management system built with PHP, MySQL, and Tailwind CSS. Features role-based access for administrators and sales representatives, inventory tracking, customer record management, and live sales reporting.",
      tags: ["PHP", "MySQL", "PDO", "Tailwind CSS", "JavaScript", "HTML5"],
      type: "fullstack",
      links: {
        github: "https://github.com/sandun440/carshowroom",
      },
      previewGradient: "from-sky-950/70 via-zinc-900 to-black",
      badge: "Dealership Management",
    },
    {
      id: "08",
      title: "Udawalawe Safari Rentals",
      category: "RENTAL BOOKING & ECO-TOURISM PLATFORM",
      description:
        "A modern rental platform for booking premium bicycles and three-wheelers in Udawalawe, helping visitors explore lake trails, teak forest paths, and national park borders with flexible hourly, daily, and weekly rates.",
      tags: ["React", "Responsive UI", "Online Booking", "Eco Tourism"],
      type: "fullstack",
      links: {
        live: "https://rentserviceudawalawa.vercel.app/",
      },
      previewGradient: "from-emerald-950/70 via-zinc-900 to-black",
      badge: "Live Rental Platform",
    },
  ];

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#070709] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header: Matching Image Layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div className="flex items-center gap-6">
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wider uppercase">
              SELECTED PROJECTS
            </h2>
            <div className="hidden sm:block h-[1px] w-24 md:w-48 bg-red-600/40" />
          </div>

          <a
            href="https://github.com/sandun440"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-red-400 transition-colors"
          >
            <span>VIEW ALL PROJECTS ON GITHUB</span>
            <FaArrowRight className="text-red-500 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Project Cards Grid - Dynamically renders ALL projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="group flex flex-col bg-[#0d0c11] rounded-2xl border border-white/10 hover:border-red-500/50 transition-all duration-500 overflow-hidden hover:shadow-[0_15px_40px_rgba(220,38,38,0.18)]"
            >
              {/* Project Preview Screen */}
              <div
                className={`relative aspect-[16/10] w-full bg-gradient-to-br ${
                  project.previewGradient || "from-zinc-900 via-neutral-900 to-black"
                } p-6 flex flex-col justify-between overflow-hidden border-b border-white/10`}
              >
                {/* Subtle mesh & glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

                {/* Top Badge */}
                <div className="flex justify-between items-center z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/10 text-gray-300 backdrop-blur-md border border-white/10">
                    {project.badge || "Project"}
                  </span>
                  <span className="font-bebas text-3xl text-red-500/50 group-hover:text-red-500 transition-colors">
                    {project.id || `0${index + 1}`}
                  </span>
                </div>

                {/* Center Title Mockup Art */}
                <div className="my-auto z-10 py-4">
                  <h4 className="font-bebas text-2xl sm:text-3xl text-white tracking-wider leading-tight group-hover:text-red-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2 font-space">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 z-10">
                  {project.tags && project.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-black/60 text-gray-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags && project.tags.length > 3 && (
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-red-950/40 text-red-400 border border-red-500/20">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer: Matching Image Details Layout */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-red-500">
                      {project.id || `0${index + 1}`}
                    </span>
                    <h3 className="font-bebas text-xl text-white tracking-wide uppercase">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-[11px] font-mono text-gray-400 mt-1 uppercase tracking-wider">
                    {project.category}
                  </p>
                </div>

                {/* Links */}
                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {project.links?.githubFrontend && (
                      <a
                        href={project.links.githubFrontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 font-mono transition-colors"
                        title="Frontend Repository"
                      >
                        <FaGithub /> FE
                      </a>
                    )}
                    {project.links?.githubBackend && (
                      <a
                        href={project.links.githubBackend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 font-mono transition-colors"
                        title="Backend Repository"
                      >
                        <FaGithub /> BE
                      </a>
                    )}
                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 font-mono transition-colors"
                      >
                        <FaGithub /> Code
                      </a>
                    )}
                  </div>

                  {project.links?.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase tracking-wider text-red-500 hover:text-red-400 transition-colors group/btn"
                    >
                      <span>Live Demo</span>
                      <FaExternalLinkAlt className="text-[10px] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  ) : (
                    <a
                      href={project.links?.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase tracking-wider text-gray-400 hover:text-red-400 transition-colors group/btn"
                    >
                      <span>GitHub Repo</span>
                      <FaArrowRight className="text-[10px] group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
