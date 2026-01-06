import React from 'react';
import { FaInstagram, FaLinkedin, FaGithub, FaDiscord, FaLinux } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="relative bg-zinc-950 pt-16 pb-8 border-t-4 border-wlugOrange z-20">
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start justify-between">
          
          {/* COLUMN 1: LOGO & SLOGAN */}
          <div className="flex flex-col items-center md:items-start space-y-4">
             <a href="https://www.wcewlug.org/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                {/* Logo Icon */}
                <div className="text-5xl text-white group-hover:text-wlugOrange transition-colors duration-300">
                  <FaLinux /> 
                </div>
                <div className="flex flex-col">
                   <h2 className="text-3xl font-black text-white tracking-wider group-hover:text-zinc-200 transition-colors">WLUG</h2>
                   <p className="text-[10px] tracking-[0.2em] text-zinc-400 uppercase group-hover:text-wlugOrange transition-colors">
                     Community | Knowledge | Share
                   </p>
                </div>
             </a>
          </div>

          {/* COLUMN 2: STAY TUNED (SOCIALS) */}
          <div className="flex flex-col items-center text-center space-y-6">
            <h3 className="text-2xl font-bold text-white">Stay Tuned!</h3>
            
            <div className="flex gap-6">
              <a href="https://instagram.com/wcewlug?igshid=YmMyMTA2M2Y=" target="_blank" rel="noopener noreferrer"
                 className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 hover:scale-110 transition-all duration-300">
                 <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/company/wlug-club/" target="_blank" rel="noopener noreferrer"
                 className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 hover:scale-110 transition-all duration-300">
                 <FaLinkedin />
              </a>
              <a href="https://github.com/Walchand-Linux-Users-Group" target="_blank" rel="noopener noreferrer"
                 className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 hover:scale-110 transition-all duration-300">
                 <FaGithub />
              </a>
              <a href="https://mobile.twitter.com/wcewlug" target="_blank" rel="noopener noreferrer"
                 className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 hover:scale-110 transition-all duration-300">
                 <FaXTwitter />
              </a>
              <a href="https://discord.com/invite/3ce8hBZfc8" target="_blank" rel="noopener noreferrer"
                 className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 hover:scale-110 transition-all duration-300">
                 <FaDiscord />
              </a>
            </div>

            <p className="text-zinc-600 text-xs mt-4">
              © 2026 WCEWLUG, ALL RIGHTS RESERVED
            </p>
          </div>

          {/* COLUMN 3: LINKS (RIGHT) */}
          <div className="flex justify-center md:justify-end gap-16 text-sm">
            
            {/* Navigation Links (Internal for smooth scroll) */}
            <div className="flex flex-col space-y-3 text-right">
               <a href="#" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all">Home</a>
               <a href="#register" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all">Register</a>
               <a href="#about" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all">About Us</a>
            </div>

            {/* Legal Links (External) */}
            <div className="flex flex-col space-y-3 text-right">
               <a href="https://github.com/Walchand-Linux-Users-Group/gitbook/blob/wiki/policies/privacy-policy.md" 
                  target="_blank" rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all">
                  Privacy Policy
               </a>
               <a href="https://github.com/Walchand-Linux-Users-Group/gitbook/blob/wiki/policies/terms-and-conditions.md" 
                  target="_blank" rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all">
                  Terms & Conditions
               </a>
               <a href="https://github.com/Walchand-Linux-Users-Group/gitbook/blob/wiki/policies/cancellation-refund-policy.md" 
                  target="_blank" rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all">
                  Refund Policy
               </a>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;