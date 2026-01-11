import React from 'react';
import { motion } from 'framer-motion';
import { FaLock, FaInstagram, FaLinkedin, FaTwitter, FaDiscord, FaPhone } from 'react-icons/fa';

const RegistrationClosed = () => {
  return (
    <section className="min-h-[70vh] flex items-center justify-center py-20 px-4 relative z-30">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-12 rounded-3xl text-center shadow-2xl relative overflow-hidden"
      >
        
        {/* Background Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-wlugOrange/20 blur-[80px] rounded-full pointer-events-none"></div>

        {/* Lock Icon */}
        <div className="w-20 h-20 bg-black/50 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <FaLock className="text-3xl text-wlugOrange" />
        </div>

        {/* Main Text */}
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          REGISTRATIONS <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-wlugOrange to-orange-600">
            CLOSED
          </span>
        </h2>

        <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
          Thank you for the overwhelming response! We have reached full capacity for 
          <span className="text-white font-semibold"> Open Source Day 2k26</span>.
        </p>

        {/* Contact Section */}
        <div className="border border-white/5 rounded-xl p-4 mb-8 inline-block">
          <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-2">
            For Further Queries
          </p>
          <a 
            href="tel:9579047160" 
            className="text-xl md:text-2xl text-white font-mono font-bold hover:text-wlugOrange transition-colors flex items-center justify-center gap-3"
          >
            <FaPhone className="text-sm text-wlugOrange" /> 
            +91 95790 47160
          </a>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8"></div>

        {/* Social Links */}
        <div className="space-y-4">
          <p className="text-sm text-zinc-500 uppercase tracking-widest font-bold">
            Stay tuned for updates
          </p>
          
          <div className="flex justify-center gap-4">
            <SocialLink href="https://instagram.com/wcewlug" icon={<FaInstagram />} label="Instagram" />
            <SocialLink href="https://linkedin.com/company/wlug-club" icon={<FaLinkedin />} label="LinkedIn" />
            <SocialLink href="https://discord.com/invite/2XESRHNPWt" icon={<FaDiscord />} label="Discord" />
            <SocialLink href="https://twitter.com/wcewlug" icon={<FaTwitter />} label="Twitter" />
          </div>
        </div>

      </motion.div>
    </section>
  );
};

// Helper Component for Social Buttons
const SocialLink = ({ href, icon, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noreferrer"
    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl text-zinc-400 hover:text-white hover:bg-wlugOrange hover:border-wlugOrange hover:-translate-y-1 transition-all duration-300 group"
    aria-label={label}
  >
    <span className="text-xl group-hover:scale-110 transition-transform">
      {icon}
    </span>
  </a>
);

export default RegistrationClosed;