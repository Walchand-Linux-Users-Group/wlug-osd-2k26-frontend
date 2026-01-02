import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaChevronRight, FaMapMarkerAlt } from 'react-icons/fa';

const scheduleData = [
  {
    id: 1,
    time: "09:00 AM",
    title: "Inauguration Ceremony",
    speaker: "Dr. Director & WLUG Board",
    location: "Main Auditorium",
    category: "event" // event, tech, break
  },
  {
    id: 2,
    time: "10:00 AM",
    title: "Session 1: The Git Singularity",
    speaker: "Aditya & Team",
    location: "Lab Complex 1",
    category: "tech"
  },
  {
    id: 3,
    time: "01:00 PM",
    title: "Lunch Break (AFK)",
    speaker: "Cafeteria",
    location: "Food Court",
    category: "break"
  },
  {
    id: 4,
    time: "02:00 PM",
    title: "Session 2: Docker & DevOps",
    speaker: "Senior DevOps Engineers",
    location: "Lab Complex 1",
    category: "tech"
  },
  {
    id: 5,
    time: "04:30 PM",
    title: "Panel Discussion & QnA",
    speaker: "Industry Alumni",
    location: "Main Auditorium",
    category: "event"
  },
];

const Schedule = () => {
  const [activeId, setActiveId] = useState(2); // Default active item

  return (
    <section id="schedule" className="py-24 px-4 md:px-6 relative">
      <div className="container mx-auto max-w-5xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">
              Event <span className="text-wlugOrange">Protocol</span>
            </h2>
            <p className="text-zinc-500">Sync your watch. Here is the plan.</p>
          </div>
          
          {/* Legend */}
          <div className="flex gap-4 text-xs font-mono text-zinc-500">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-wlugOrange"></span> Tech</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Event</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-zinc-600"></span> Break</span>
          </div>
        </div>

        {/* THE DASHBOARD CONTAINER */}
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
              {/* Active Indicator Bar (Left) */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 transition-colors duration-300 
                ${activeId === item.id ? 'bg-wlugOrange' : 'bg-transparent group-hover:bg-zinc-800'}`} 
              />

              {/* 1. Time Column */}
              <div className="p-6 md:p-8 md:w-48 flex items-center gap-3 border-r border-white/5 border-dashed">
                <FaClock className={`text-sm ${activeId === item.id ? 'text-wlugOrange' : 'text-zinc-600'}`} />
                <span className={`font-mono text-lg tracking-wider ${activeId === item.id ? 'text-white' : 'text-zinc-500'}`}>
                  {item.time}
                </span>
              </div>

              {/* 2. Content Column */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                   <h3 className={`text-xl font-bold transition-colors ${activeId === item.id ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
                     {item.title}
                   </h3>
                   {activeId === item.id && (
                     <span className="px-3 py-1 rounded-full bg-wlugOrange/10 text-wlugOrange text-xs font-bold border border-wlugOrange/20">
                        LIVE
                     </span>
                   )}
                </div>
                
                <div className="flex items-center gap-6 text-sm text-zinc-500">
                  <span>{item.speaker}</span>
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-xs" /> {item.location}
                  </span>
                </div>
              </div>

              {/* 3. Arrow Action (Right) */}
              <div className="p-6 md:p-8 flex items-center justify-end text-zinc-700">
                 <FaChevronRight className={`transform transition-transform duration-300 ${activeId === item.id ? 'text-wlugOrange rotate-90 md:rotate-0' : ''}`} />
              </div>

            </motion.div>
          ))}
          
        </div>
        
        <p className="text-center text-zinc-600 text-sm mt-8 font-mono">
          // Timings are subject to minor changes based on flow.
        </p>

      </div>
    </section>
  );
};

export default Schedule;