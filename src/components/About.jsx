import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left: The Terminal Window */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          {/* Glow effect behind the terminal */}
          <div className="absolute -inset-1 bg-gradient-to-r from-wlugOrange to-orange-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative rounded-xl bg-[#0c0c0c] border border-white/10 shadow-2xl overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <div className="ml-4 text-xs text-gray-400 font-mono">root@wlug-server: ~</div>
            </div>
            
            {/* Terminal Body */}
            <div className="p-6 font-mono text-sm md:text-base leading-relaxed h-[300px] overflow-y-auto custom-scrollbar">
              <div className="mb-4">
                <span className="text-green-400">➜</span> <span className="text-blue-400">~</span> <span className="text-gray-300">whoami</span>
              </div>
              <div className="text-gray-300 mb-6">
                &gt; Walchand Linux Users' Group
              </div>

              <div className="mb-4">
                <span className="text-green-400">➜</span> <span className="text-blue-400">~</span> <span className="text-gray-300">cat description.txt</span>
              </div>
              <div className="text-gray-400">
                &gt; Established in 2003, we are a community of open-source enthusiasts. <br/><br/>
                &gt; We believe in <span className="text-wlugOrange">"Knowledge Sharing"</span>. From Linux kernels to Cloud DevOps, we explore it all.
                <span className="animate-pulse inline-block w-2 h-4 bg-wlugOrange ml-1 align-middle"></span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: The Title & Context */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <h2 className="text-wlugOrange font-mono text-sm tracking-widest mb-4 uppercase">
            // About The Community
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            More than just <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
              Lines of Code.
            </span>
          </h3>
          <p className="text-zinc-400 text-lg leading-relaxed mb-8">
            We are the oldest coding club at Walchand College of Engineering. 
            Open Source Day is our flagship event where we bridge the gap between 
            academic theory and industry reality.
          </p>
          
          <div className="flex gap-8">
            <div>
              <h4 className="text-3xl font-bold text-white">20+</h4>
              <p className="text-zinc-500 text-sm">Years Active</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white">5k+</h4>
              <p className="text-zinc-500 text-sm">Alumni Network</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;