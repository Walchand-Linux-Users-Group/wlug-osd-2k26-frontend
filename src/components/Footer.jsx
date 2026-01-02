import React from 'react';
import { FaInstagram, FaLinkedin, FaGithub, FaTwitter, FaDiscord } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6"; // Standard new X logo

const Footer = () => {
  return (
    <footer className="relative bg-zinc-950 pt-16 pb-8 border-t-4 border-wlugOrange z-20">
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start justify-between">
          
          {/* COLUMN 1: LOGO & SLOGAN */}
          <div className="flex flex-col items-center md:items-start space-y-4">
             {/* Replace with your actual Logo Image if you have one */}
             <div className="flex items-center gap-3">
                {/* Placeholder Logo Icon */}
                <div className="text-4xl text-white">
                  {/* <FaLinux />  */}
                </div>
                <div className="flex flex-col">
                   <h2 className="text-3xl font-black text-white tracking-wider">WLUG</h2>
                   <p className="text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                     Community | Knowledge | Share
                   </p>
                </div>
             </div>
          </div>

          {/* COLUMN 2: STAY TUNED (CENTER) */}
          <div className="flex flex-col items-center text-center space-y-6">
            <h3 className="text-2xl font-bold text-white">Stay Tuned!</h3>
            
            <div className="flex gap-6">
              <a href="#" className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 transition-all"><FaInstagram /></a>
              <a href="#" className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 transition-all"><FaLinkedin /></a>
              <a href="#" className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 transition-all"><FaGithub /></a>
              <a href="#" className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 transition-all"><FaXTwitter /></a>
              <a href="#" className="text-3xl text-zinc-400 hover:text-wlugOrange hover:-translate-y-1 transition-all"><FaDiscord /></a>
            </div>

            <p className="text-zinc-600 text-xs mt-4">
              © 2026 WCEWLUG, ALL RIGHTS RESERVED
            </p>
          </div>

          {/* COLUMN 3: LINKS (RIGHT) */}
          <div className="flex justify-center md:justify-end gap-16 text-sm">
            
            {/* Navigation Links */}
            <div className="flex flex-col space-y-3 text-right">
               <a href="#" className="text-zinc-400 hover:text-white transition-colors">Home</a>
               <a href="#register" className="text-zinc-400 hover:text-white transition-colors">Register</a>
               <a href="#about" className="text-zinc-400 hover:text-white transition-colors">About Us</a>
            </div>

            {/* Legal Links */}
            <div className="flex flex-col space-y-3 text-right">
               <a href="#" className="text-zinc-400 hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="text-zinc-400 hover:text-white transition-colors">Terms & Conditions</a>
               <a href="#" className="text-zinc-400 hover:text-white transition-colors">Refund Policy</a>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;