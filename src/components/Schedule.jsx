import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaChevronRight, FaMapMarkerAlt, FaLaptopCode, FaShieldAlt } from 'react-icons/fa';

const scheduleData = [
  {
    id: 1,
    time: "09:00 AM",
    title: "Session 1A: Open Source & Linux",
    speaker: "Sweta Patel",
    location: "Main CCF",
    type: "git",
    desc: "Philosophy of FOSS, basic Linux commands (ls, pwd, cat), and setting up the environment."
  },
  {
    id: 2,
    time: "10:30 AM",
    title: "Session 1B: Git Mastery",
    speaker: "Siddharth Shrimali",
    location: "Main CCF",
    type: "git",
    desc: "Deep dive into VCS. Git architecture, branching, merging, handling conflicts, and Pull Requests."
  },
  {
    id: 3,
    time: "12:00 PM",
    title: "Networking Break",
    speaker: "Community",
    location: "Cafeteria",
    type: "break",
    desc: "Refreshments and open discussion."
  },
  {
    id: 4,
    time: "01:00 PM",
    title: "Session 2A: CyberSec & Tools",
    speaker: "Varun Kachroo",
    location: "Main CCF",
    type: "security",
    desc: "CIA Triad and the Hacker's Toolkit: John The Ripper, Nmap, Metasploit, and Wireshark."
  },
  {
    id: 5,
    time: "02:00 PM",
    title: "Session 2B: Detection & Defense",
    speaker: "Neel Shinde",
    location: "Main CCF",
    type: "security",
    desc: "Analyzing logs, identifying brute force attacks, and securing outbound traffic."
  },
  {
    id: 6,
    time: "03:00 PM",
    title: "SPECIAL: Reverse Engineering",
    speaker: "Chaitanya Patil",
    location: "Main CCF",
    type: "special",
    desc: "The star event. Unraveling the secrets of compiled code."
  },
];

const Schedule = () => {
  const [activeId, setActiveId] = useState(1);

  return (
    <section id="schedule" className="py-24 px-4 md:px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">
              Event <span className="text-wlugOrange">Timeline</span>
            </h2>
            <p className="text-zinc-500">A packed day of code, security, and innovation.</p>
          </div>
          
          {/* <div className="flex gap-4 text-xs font-mono text-zinc-500">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-wlugOrange"></span> Git/Linux</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Security</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Special</span>
          </div> */}
        </div>

        <div className="bg-zinc-900/40 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-sm">
          {scheduleData.map((item) => (
            <motion.div 
              key={item.id}
              initial={false}
              onClick={() => setActiveId(item.id)}
              className={`group relative flex flex-col md:flex-row border-b border-white/5 cursor-pointer transition-all duration-300
                ${activeId === item.id ? 'bg-white/5' : 'hover:bg-white/[0.02]'}
              `}
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1 transition-colors duration-300 
                ${activeId === item.id ? 'bg-wlugOrange' : 'bg-transparent group-hover:bg-zinc-800'}`} 
              />

              {/* Time */}
              <div className="p-6 md:p-8 md:w-48 flex items-center gap-3 border-r border-white/5 border-dashed">
                <FaClock className={`text-sm ${activeId === item.id ? 'text-wlugOrange' : 'text-zinc-600'}`} />
                <span className={`font-mono text-lg tracking-wider ${activeId === item.id ? 'text-white' : 'text-zinc-500'}`}>
                  {item.time}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                   <h3 className={`text-xl font-bold transition-colors ${activeId === item.id ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
                     {item.title}
                   </h3>
                   {item.type === 'special' && (
                     <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-bold border border-purple-500/30 animate-pulse">
                        STAR EVENT
                     </span>
                   )}
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-sm text-zinc-500 mb-3">
                  {/* <span className="text-zinc-300 font-medium">Speaker: {item.speaker}</span> */}
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-xs" /> {item.location}
                  </span>
                </div>

                {/* Description - Only shows when active */}
                 <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: activeId === item.id ? 'auto' : 0, opacity: activeId === item.id ? 1 : 0 }}
                    className="overflow-hidden"
                 >
                    <p className="text-zinc-400 text-sm leading-relaxed border-t border-white/5 pt-3">
                      {item.desc}
                    </p>
                 </motion.div>
              </div>

              <div className="p-6 md:p-8 flex items-center justify-end text-zinc-700">
                 <FaChevronRight className={`transform transition-transform duration-300 ${activeId === item.id ? 'text-wlugOrange rotate-90 md:rotate-0' : ''}`} />
              </div>

            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Schedule;