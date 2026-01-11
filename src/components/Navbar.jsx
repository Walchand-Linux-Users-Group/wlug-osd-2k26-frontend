import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.8 }}
    // ADDED: pointer-events-none (so you can click through the empty parts)
    className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-zinc-900/50 border-b border-white/5 pointer-events-none"
  >
    {/* Logo Section */}
    {/* ADDED: pointer-events-auto (so you can click the logo) */}
    <div className="flex items-center gap-2 pointer-events-auto cursor-pointer">
      <span className="text-xl font-bold tracking-wider text-white">
        <span className="text-wlugOrange">WLUG</span> / OSD
      </span>
    </div>
    
    {/* Links Section */}
    {/* ADDED: pointer-events-auto */}
    <div className="hidden md:flex gap-8 text-lg font-medium text-zinc-400 pointer-events-auto">
      <a href="#about" className="hover:text-wlugOrange transition-colors">About</a>
      <a href="#schedule" className="hover:text-wlugOrange transition-colors">Schedule</a>
      <a href="#hero-section" className="hover:text-wlugOrange transition-colors">Go to Top</a>
    </div>

    {/* Button Section */}
    {/* ADDED: pointer-events-auto */}
    {/* <a href="#register" className="pointer-events-auto bg-wlugOrange text-white px-6 py-2 rounded-md font-bold hover:bg-orange-500 transition-all shadow-[0_0_15px_rgba(255,102,0,0.3)]">Register Now</a> */}

  </motion.nav>
  );
};

export default Navbar;