import React from 'react';
import { motion } from 'framer-motion';
import { FaGitAlt, FaGithub, FaDocker, FaJenkins } from 'react-icons/fa';
import { SiTerraform, SiJfrog } from 'react-icons/si';

// Data for the cards
const sessions = [
  {
    id: 'git',
    title: 'Version Control',
    icon: <FaGitAlt className="text-6xl" />,
    desc: 'Master the art of branching, merging, and resolving conflicts.',
    color: 'hover:border-orange-500 hover:shadow-orange-500/20',
    bgGradient: 'from-orange-500/10 to-transparent',
    colSpan: 'md:col-span-2' // Takes up 2 columns
  },
  {
    id: 'github',
    title: 'Collaboration',
    icon: <FaGithub className="text-6xl" />,
    desc: 'Pull requests, code reviews, and remote repositories.',
    color: 'hover:border-purple-500 hover:shadow-purple-500/20',
    bgGradient: 'from-purple-500/10 to-transparent',
    colSpan: 'md:col-span-1'
  },
  {
    id: 'cicd',
    title: 'CI/CD Pipelines',
    icon: <FaJenkins className="text-6xl" />,
    desc: 'Automate your build, test, and deployment cycles.',
    color: 'hover:border-red-500 hover:shadow-red-500/20',
    bgGradient: 'from-red-500/10 to-transparent',
    colSpan: 'md:col-span-1'
  },
  {
    id: 'docker',
    title: 'Containerization',
    icon: <FaDocker className="text-6xl" />,
    desc: 'Package applications into portable containers.',
    color: 'hover:border-blue-500 hover:shadow-blue-500/20',
    bgGradient: 'from-blue-500/10 to-transparent',
    colSpan: 'md:col-span-2'
  },
  {
    id: 'infra',
    title: 'IaC & Terraform',
    icon: <SiTerraform className="text-6xl" />,
    desc: 'Manage infrastructure as code efficiently.',
    color: 'hover:border-violet-500 hover:shadow-violet-500/20',
    bgGradient: 'from-violet-500/10 to-transparent',
    colSpan: 'md:col-span-3' // Full width
  },
];

const Sessions = () => {
  return (
    <section id="tech-stack" className="py-24 px-6">
      <div className="container mx-auto max-w-5xl">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            The <span className="text-wlugOrange">Arsenal</span>
          </h2>
          <p className="text-zinc-500">
            Tools you will master during the event.
          </p>
        </div>

        {/* The Grid */}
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
              {/* Background Gradient Effect */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-3xl -mr-16 -mt-16`}></div>

              {/* Icon */}
              <div className="relative z-10 mb-6 text-zinc-400 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>

              {/* Text */}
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