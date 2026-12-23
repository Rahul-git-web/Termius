import React from "react";

export function Starfield() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-opacity duration-300"
    >
      {/* Deep cosmic nebula gradients */}
      <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full dark:bg-indigo-600/10 bg-indigo-400/15 blur-[130px] transition-colors duration-300" />
      <div className="absolute top-[40%] right-[-5%] w-[500px] h-[500px] rounded-full dark:bg-purple-600/10 bg-purple-400/15 blur-[140px] transition-colors duration-300" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[550px] h-[550px] rounded-full dark:bg-cyan-600/8 bg-cyan-400/15 blur-[120px] transition-colors duration-300" />

      {/* Subtle star particle grid pattern */}
      <svg
        className="absolute inset-0 w-full h-full dark:opacity-35 opacity-25 transition-opacity duration-300"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Scattered representative starfield dots */}
        <circle cx="12%" cy="18%" r="1" fill="#ffffff" opacity="0.8" />
        <circle cx="28%" cy="12%" r="1.5" fill="#38bdf8" opacity="0.7" />
        <circle cx="45%" cy="25%" r="1" fill="#ffffff" opacity="0.5" />
        <circle cx="68%" cy="15%" r="2" fill="url(#star-glow)" />
        <circle cx="82%" cy="22%" r="1" fill="#ffffff" opacity="0.6" />
        <circle cx="92%" cy="8%" r="1.5" fill="#a855f7" opacity="0.6" />

        <circle cx="8%" cy="55%" r="1.5" fill="#ffffff" opacity="0.7" />
        <circle cx="22%" cy="48%" r="1" fill="#38bdf8" opacity="0.5" />
        <circle cx="35%" cy="65%" r="2" fill="url(#star-glow)" />
        <circle cx="58%" cy="52%" r="1" fill="#ffffff" opacity="0.6" />
        <circle cx="75%" cy="62%" r="1.5" fill="#ffffff" opacity="0.8" />
        <circle cx="88%" cy="45%" r="1" fill="#a855f7" opacity="0.5" />

        <circle cx="15%" cy="85%" r="1" fill="#ffffff" opacity="0.6" />
        <circle cx="30%" cy="92%" r="1.5" fill="#38bdf8" opacity="0.7" />
        <circle cx="52%" cy="80%" r="1" fill="#ffffff" opacity="0.5" />
        <circle cx="65%" cy="88%" r="2" fill="url(#star-glow)" />
        <circle cx="85%" cy="90%" r="1" fill="#ffffff" opacity="0.7" />
        <circle cx="95%" cy="75%" r="1.5" fill="#ffffff" opacity="0.6" />
      </svg>
    </div>
  );
}
