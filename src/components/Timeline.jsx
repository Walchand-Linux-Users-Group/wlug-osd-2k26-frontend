import React from 'react';
import { motion } from 'framer-motion';

const events = [
  { year: 'as', title: 'LinuxDiary', desc: 'Introduction to the Linux Kernel and Shell.' },
  { year: 'October', title: 'Open Source Day', desc: 'The biggest tech fest celebrating FOSS.' },
  { year: 'February', title: 'Metamorphosis', desc: 'Workshops on Docker, Kubernetes & Cloud.' },
  { year: 'April', title: 'Technotweet', desc: 'National level technical symposium.' },
];

const Timeline = () => {
  return (
    <section id="sessions" className="py-24 relative">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The <span className="text-wlugOrange">Legacy</span> Flow</h2>
          <p className="text-zinc-500">Our journey through the academic year.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* The Central Line (Circuit Trace) */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-zinc-700 to-transparent md:-translate-x-1/2"></div>

          {events.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative flex items-center gap-8 mb-16 md:mb-24 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* The "Node" (Circuit Point) */}
              <div className="absolute left-[20px] md:left-1/2 w-4 h-4 bg-zinc-900 border-2 border-wlugOrange rounded-full z-10 md:-translate-x-1/2 shadow-[0_0_15px_rgba(255,102,0,0.5)]">
                 <div className="absolute inset-0 bg-wlugOrange rounded-full animate-ping opacity-20"></div>
              </div>

              {/* Spacer for Desktop alignment */}
              <div className="hidden md:block w-1/2" />

              {/* The Event Card */}
              <div className="ml-12 md:ml-0 w-full md:w-1/2 pl-0 md:px-8">
                <div className="group p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-wlugOrange/30 transition-all hover:bg-zinc-900/80 backdrop-blur-sm">
                  {/* <span className="text-wlugOrange font-mono text-xs tracking-widest mb-2 block">
                    {item.year}
                  </span> */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-wlugOrange transition-colors">
                    {item.title}
                  </h3>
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

export default Timeline;