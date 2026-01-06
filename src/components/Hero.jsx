import React from 'react';
import { motion } from 'framer-motion';
// import Spline from '@splinetool/react-spline'; // Uncomment later

const Hero = () => {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center px-4">
      
      {/* 3D Element Container - Centered and Floating */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] z-0 pointer-events-none opacity-60"
      >
         {/* PLACEHOLDER FOR 3D SPHERE/LOGO */}
         {/* <Spline scene="YOUR_SPLINE_URL" /> */}
      </motion.div>

      {/* Main Content Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-4xl"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-wlugOrange text-sm font-mono mb-6 backdrop-blur-md">
          🚀 Open Source Day 2026 is loading...
        </span>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 drop-shadow-2xl">
          OPEN SOURCE DAY <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-wlugOrange to-yellow-500">
            2K26
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Join the largest open source gathering at Walchand College of Engineering. 
          Master Git, DevOps, and the art of collaboration.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a href="#register" className="group relative px-8 py-3 bg-wlugOrange text-black font-bold rounded-lg overflow-hidden transition-all hover:scale-105">
            <div className="absolute inset-0 w-full h-full bg-white/20 group-hover:translate-x-full transition-transform duration-500 skew-x-12 -translate-x-full"></div>
            Register Now
          </a>
          
          <a href="#schedule" className="px-8 py-3 bg-transparent border border-gray-700 text-white rounded-lg hover:border-wlugOrange hover:text-wlugOrange transition-colors">
            View Schedule
          </a>
        </div>
      </motion.div>

      {/* Stats / Logos at Bottom */}
      <div className="absolute bottom-10 w-full border-t border-white/5 pt-6">
        <div className="container mx-auto flex justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Icons would go here (Git, Docker, etc) */}
             <span className="font-bold text-xl">Git</span>
             <span className="font-bold text-xl">Docker</span>
             <span className="font-bold text-xl">Linux</span>
        </div>
      </div>

    </div>
  );
};

export default Hero;