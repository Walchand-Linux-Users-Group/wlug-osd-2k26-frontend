import React from 'react';
import { motion } from 'framer-motion';
import { FaGitAlt, FaLinux, FaUserSecret, FaBug, FaShieldAlt } from 'react-icons/fa';
import { SiKalilinux, SiWireshark, SiGnubash } from 'react-icons/si';

const sessions = [
  {
    id: 'opensource',
    title: 'Open Source & Linux',
    icon: <FaLinux className="text-6xl" />,
    desc: 'The foundation of modern computing. Master the terminal (ls, pwd, mkdir) and understand the FOSS philosophy.',
    color: 'hover:border-yellow-500 hover:shadow-yellow-500/20',
    bgGradient: 'from-yellow-500/10 to-transparent',
    colSpan: 'md:col-span-2'
  },
  {
    id: 'git',
    title: 'Version Control (Git)',
    icon: <FaGitAlt className="text-6xl" />,
    desc: 'From "git init" to complex branching and merge conflicts. Centralized vs Distributed VCS.',
    color: 'hover:border-orange-600 hover:shadow-orange-600/20',
    bgGradient: 'from-orange-600/10 to-transparent',
    colSpan: 'md:col-span-1'
  },
  {
    id: 'cybersec',
    title: 'Cybersecurity & Defense',
    icon: <FaShieldAlt className="text-6xl" />,
    desc: 'CIA Triad, Attack Vectors, and Defense. Learn to detect brute force and unusual DNS queries.',
    color: 'hover:border-green-500 hover:shadow-green-500/20',
    bgGradient: 'from-green-500/10 to-transparent',
    colSpan: 'md:col-span-1'
  },
  {
    id: 'tools',
    title: 'The Hacker\'s Toolkit',
    icon: <SiKalilinux className="text-6xl" />,
    desc: 'Hands-on with Nmap, Wireshark, Metasploit, John The Ripper, and Maltego.',
    color: 'hover:border-red-500 hover:shadow-red-500/20',
    bgGradient: 'from-red-500/10 to-transparent',
    colSpan: 'md:col-span-2'
  },
  {
    id: 'reverse',
    title: 'SPECIAL: Reverse Engineering',
    icon: <FaBug className="text-6xl" />,
    desc: 'Deconstruct software to understand its architecture. The ultimate "Black Box" challenge.',
    color: 'hover:border-purple-500 hover:shadow-purple-500/20',
    bgGradient: 'from-purple-500/10 to-transparent',
    colSpan: 'md:col-span-3' // Full width highlight
  },
];

const Sessions = () => {
  return (
    <section id="tech-stack" className="py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            The <span className="text-wlugOrange">Curriculum</span>
          </h2>
          <p className="text-zinc-500">
            From Source Code to Security Audits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sessions.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`
                ${item.colSpan} 
                group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/50 backdrop-blur-sm p-8
                transition-all duration-300 hover:-translate-y-1 ${item.color} hover:border-opacity-50
              `}
            >
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-3xl -mr-16 -mt-16`}></div>

              <div className="relative z-10 mb-6 text-zinc-400 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-zinc-400 group-hover:text-zinc-300 transition-colors text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sessions;