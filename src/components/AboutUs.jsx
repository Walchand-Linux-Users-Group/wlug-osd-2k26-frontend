import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinux, FaUbuntu, FaFedora, FaRedhat } from 'react-icons/fa';


// 1. Data for the Timeline
const events = [
  { year: 'August', title: 'LinuxDiary', desc: 'The journey begins here. Introduction to the Linux Kernel, Shell scripting, and FOSS ideology.', icon: <FaLinux /> },
  { year: 'October', title: 'Open Source Day', desc: 'Our flagship international tech fest celebrating the spirit of collaboration and code.', icon: <FaUbuntu /> },
  { year: 'February', title: 'Metamorphosis', desc: 'Transforming students into developers through workshops on Docker, K8s, and Cloud.', icon: <FaFedora /> },
  { year: 'April', title: 'Technotweet', desc: 'A national-level symposium. The ultimate test of technical prowess and innovation.', icon: <FaRedhat /> },
];

// 2. Data for the Gallery (Placeholders - replace src with your actual images)
const galleryImages = [
  { src: "https://res.cloudinary.com/dgqi8yqza/image/upload/v1767728827/ex_pvp_joouij.jpg?auto=format&fit=crop&q=80&w=300&h=300", rotate: "-rotate-6" },
  { src: "https://res.cloudinary.com/dgqi8yqza/image/upload/v1767728827/rugved_xvcvxh.jpg?auto=format&fit=crop&q=80&w=300&h=300", rotate: "rotate-3" },
  { src: "https://res.cloudinary.com/dgqi8yqza/image/upload/v1767728827/group_fjfroh.jpg?auto=format&fit=crop&q=80&w=300&h=300", rotate: "-rotate-3" },
  { src: "https://res.cloudinary.com/dgqi8yqza/image/upload/v1767728827/memory_gq4e4c.jpg?auto=format&fit=crop&q=80&w=300&h=300", rotate: "rotate-6" },
];

const AboutUs = () => {
  // State to track which card is active (for mobile toggle)
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      
      {/* Background Noise Texture for separation */}
      <div className="absolute inset-0 bg-white/[0.02] z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* ==================== PART 1: INTRO & GALLERY ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          
          {/* Left: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1" // Ensure text is below images on mobile if needed
          >
            <div className="inline-block px-4 py-1 rounded-full border border-wlugOrange/30 bg-wlugOrange/10 text-wlugOrange text-xs font-mono mb-6">
              EST. 2003
            </div>
            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
              We Are <span className="text-wlugOrange">WLUG.</span> <br />
              Community First.
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              The Walchand Linux Users' Group is a club of open-source enthusiasts. 
              We don't just write code; we build culture. From the kernel to the cloud, 
              we strive to bridge the gap between academic theory and industry reality.
            </p>
            <p className="text-zinc-500 italic border-l-4 border-wlugOrange pl-4">
              "For the love of Open Source."
            </p>
          </motion.div>

          {/* Right: The Polaroid Gallery (Updated with Mobile Fixes) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[400px] w-full flex items-center justify-center order-1 lg:order-2"
          >
            {galleryImages.map((img, index) => (
              <motion.div
                key={index}
                // DESKTOP: Hover works
                whileHover={{ scale: 1.1, rotate: 0, zIndex: 50 }}
                // MOBILE: Tap works
                whileTap={{ scale: 1.1, rotate: 0, zIndex: 50 }}
                onClick={() => setActiveCard(index)}
                
                className={`absolute w-64 h-80 bg-white p-3 shadow-2xl rounded-sm transform transition-all duration-300 cursor-pointer ${img.rotate}
                   ${activeCard === index ? 'z-50 scale-110 !rotate-0' : ''}
                `}
                style={{ 
                  zIndex: index, 
                  // Responsive Positioning Logic
                  left: typeof window !== 'undefined' && window.innerWidth < 768 
                    ? (index * 25 - 40) + 'px'  // Tighter overlap for mobile screens
                    : (index * 40) + 'px'       // Standard spread for desktop
                }}
              >
                {/* Image Area */}
                <div className="w-full h-56 bg-zinc-200 overflow-hidden mb-4 pointer-events-none">
                  <img src={img.src} alt="Event Memory" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                {/* Caption Area */}
                <div className="text-center font-mono text-zinc-800 text-sm opacity-70">
                  Memory_0{index + 1}.jpg
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>


        {/* ==================== PART 2: THE LEGACY FLOW ==================== */}
        <div className="relative">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-white">The <span className="text-wlugOrange">Legacy</span> Flow</h3>
            <p className="text-zinc-500 mt-2">Our annual timeline of technical excellence.</p>
          </div>

          {/* The Central Line (Now Brighter) */}
          <div className="absolute left-[20px] md:left-1/2 top-24 bottom-0 w-1 bg-zinc-800 md:-translate-x-1/2"></div>
          <div className="absolute left-[20px] md:left-1/2 top-24 bottom-0 w-px bg-wlugOrange/50 md:-translate-x-1/2 shadow-[0_0_15px_#ff6600]"></div>

          {events.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-center gap-8 mb-16 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              
              {/* The Glowing Node */}
              <div className="absolute left-[20px] md:left-1/2 w-8 h-8 bg-zinc-950 border-4 border-wlugOrange rounded-full z-10 md:-translate-x-1/2 flex items-center justify-center shadow-[0_0_20px_rgba(255,102,0,0.6)]">
                 <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>

              {/* Spacer for Desktop */}
              <div className="hidden md:block w-1/2" />

              {/* The Content Card (High Contrast Fix) */}
              <div className="ml-16 md:ml-0 w-full md:w-1/2 md:px-12">
                <div className="group relative bg-zinc-800 border border-zinc-700 p-6 rounded-xl shadow-xl hover:shadow-2xl hover:border-wlugOrange transition-all duration-300">
                  
                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-wlugOrange/10 to-transparent rounded-tr-xl"></div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded bg-black/30 border border-white/5 text-wlugOrange font-mono text-xs font-bold tracking-wider">
                      {item.year}
                    </span>
                    <div className="text-zinc-500 text-2xl group-hover:text-wlugOrange transition-colors">
                      {item.icon}
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-wlugOrange transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutUs;