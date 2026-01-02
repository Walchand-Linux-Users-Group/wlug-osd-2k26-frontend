import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      // UPDATED: bg-black/30 -> bg-zinc-900/50 for a smoother match
      className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-zinc-900/50 border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold tracking-wider text-white">
          <span className="text-wlugOrange">WLUG</span> / OSD
        </span>
      </div>
      
      <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
        <a href="#about" className="hover:text-wlugOrange transition-colors">About</a>
        <a href="#sessions" className="hover:text-wlugOrange transition-colors">Sessions</a>
        <a href="#schedule" className="hover:text-wlugOrange transition-colors">Schedule</a>
      </div>

      <button className="bg-wlugOrange text-black px-6 py-2 rounded-md font-bold hover:bg-orange-500 transition-all shadow-[0_0_15px_rgba(255,102,0,0.3)]">
        Register Now
      </button>
    </motion.nav>
  );
};

export default Navbar;