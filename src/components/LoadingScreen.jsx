import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Smooth progress counter from 0 to 100
    const duration = 2200; // total duration in ms
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step + (Math.random() * 1.5 - 0.5);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800);
          }, 400);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Dynamic phase label based on progress
  const getPhaseText = () => {
    if (progress < 25) return "INITIALIZING CREATIVE ENGINE";
    if (progress < 60) return "CURATING SELECTED WORKS";
    if (progress < 90) return "SCALING USER EXPERIENCES";
    return "WELCOME TO MY PORTFOLIO";
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="editorial-loader"
          initial={{ y: 0 }}
          exit={{ y: "-100%", opacity: 0.95 }}
          transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-50 bg-[#070709] flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none overflow-hidden"
        >
          {/* Subtle Ambient Red Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none" />

          {/* Faint Giant Background Watermark "PORTFOLIO" */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.04]">
            <span className="font-bebas text-[30vw] text-white tracking-widest font-black leading-none">
              PORTFOLIO
            </span>
          </div>

          {/* TOP BAR: Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-gray-400 border-b border-white/5 pb-4"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="font-bebas text-xl sm:text-2xl text-white tracking-wider">
                SANDUN <span className="text-red-600">SAMEERA</span>
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-4 text-[11px] text-gray-400">
              <span>EDITION &bull; 2026</span>
              <span className="w-1 h-1 rounded-full bg-red-600" />
              <span>FULL STACK DEVELOPER</span>
            </div>

            <div className="text-red-500 font-mono text-[11px] font-bold">
              ✦ LOADING
            </div>
          </motion.div>

          {/* CENTER: Massive Minimalist Counter & Script Accent */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
            {/* Cursive Accent */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-script text-2xl sm:text-3xl md:text-4xl text-gray-300 mb-2"
            >
              Turning ideas into powerful digital experiences
            </motion.p>

            {/* Giant Typographic Counter */}
            <div className="flex items-baseline justify-center">
              <motion.span
                className="font-bebas text-8xl sm:text-9xl md:text-[12rem] lg:text-[14rem] font-black text-white leading-none tracking-tight"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                {Math.floor(progress).toString().padStart(2, "0")}
              </motion.span>
              <span className="font-bebas text-4xl sm:text-6xl md:text-8xl text-red-600 ml-2 font-black leading-none">
                %
              </span>
            </div>

            {/* Minimalist Razor Progress Line */}
            <div className="w-56 sm:w-72 md:w-96 h-[2px] bg-white/10 rounded-full mt-4 sm:mt-6 overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-red-700 via-red-500 to-red-600 shadow-[0_0_15px_rgba(220,38,38,0.9)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Dynamic Status Text */}
            <motion.div
              key={getPhaseText()}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 sm:mt-5 text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-red-400 font-semibold"
            >
              {getPhaseText()}
            </motion.div>
          </div>

          {/* BOTTOM BAR: Editorial Footer */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-widest text-gray-500 border-t border-white/5 pt-4"
          >
            <div>
              <span>SRI LANKA</span>
            </div>

            <div className="flex items-center gap-2 text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-gray-300">AVAILABLE FOR FREELANCE & HIRE</span>
            </div>

            <div className="hidden sm:block">
              <span>&copy; {new Date().getFullYear()}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
