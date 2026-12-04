import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Database } from 'lucide-react';

import reactLogo from '../../images/react.png';
import jsLogo from '../../images/js.png';
import nodeLogo from '../../images/nodejs.png';
import cppLogo from '../../images/c-.png';
import dsaLogo from '../../images/hierarchical-structure.png';
import gitLogo from '../../images/github.png';
import pythonLogo from '../../images/python.png';

export default function Skills() {
  const skillsData = [
    {
      name: 'AI & AGENTS',
      LucideIcon: Bot,
      level: 'ADVANCED',
      levelColor: 'text-blue-400 border-blue-400/25 bg-blue-400/5',
      percentage: 85,
      tags: ['LLM Integration', 'RAG', 'MCP', 'LangChain', 'LangGraph'],
    },
    {
      name: 'FRONTEND',
      icon: reactLogo,
      level: 'ADVANCED',
      levelColor: 'text-blue-400 border-blue-400/25 bg-blue-400/5',
      percentage: 85,
      tags: ['React', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    {
      name: 'TYPESCRIPT & JS',
      icon: jsLogo,
      level: 'ADVANCED',
      levelColor: 'text-blue-400 border-blue-400/25 bg-blue-400/5',
      percentage: 85,
      tags: ['TypeScript', 'JavaScript', 'Async/ES6+'],
    },
    {
      name: 'NODE & EXPRESS JS',
      icon: nodeLogo,
      level: 'ADVANCED',
      levelColor: 'text-green-400 border-green-400/25 bg-green-400/5',
      percentage: 80,
      tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'RBAC'],
    },
    {
      name: 'DATABASES',
      LucideIcon: Database,
      level: 'INTERMEDIATE',
      levelColor: 'text-blue-400 border-blue-400/25 bg-blue-400/5',
      percentage: 75,
      tags: ['PostgreSQL', 'MongoDB', 'Redis', 'SQL'],
    },
    {
      name: 'C / C++ PROGRAMMING',
      icon: cppLogo,
      level: 'EXPERT',
      levelColor: 'text-green-400 border-green-400/25 bg-green-400/5',
      percentage: 95,
      tags: ['C++', 'C', 'OOP', 'STL'],
    },
    {
      name: 'DSA & CORE CS',
      icon: dsaLogo,
      level: 'ADVANCED',
      levelColor: 'text-purple-400 border-purple-400/25 bg-purple-400/5',
      percentage: 85,
      tags: ['DSA (200+)', 'DBMS', 'OS', 'Computer Networks'],
    },
    {
      name: 'TOOLS & PLATFORMS',
      icon: gitLogo,
      level: 'ADVANCED',
      levelColor: 'text-purple-400 border-purple-400/25 bg-purple-400/5',
      percentage: 80,
      tags: ['Git & GitHub', 'Docker', 'Vercel', 'Render'],
    },
    {
      name: 'PYTHON',
      icon: pythonLogo,
      level: 'INTERMEDIATE',
      levelColor: 'text-orange-400 border-orange-400/25 bg-orange-400/5',
      percentage: 65,
      tags: ['Python', 'Scripting', 'AI Tooling'],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 py-24 relative">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-center text-4xl md:text-5xl font-extrabold leading-tight mb-20 bg-gradient-to-r from-gray-100 via-gray-200 to-blue-400 bg-clip-text text-transparent"
      >
        Technical Skills
      </motion.h2>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
      >
        {skillsData.map((skill, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="glass-panel glass-panel-hover rounded-[2rem] p-6 flex flex-col gap-6 border border-white/5 relative group transition-all duration-300 hover:border-t-2 hover:border-t-blue-500 hover:scale-[1.02] hover:-translate-y-1"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-white text-lg font-bold flex items-center gap-3">
                {skill.LucideIcon ? (
                  <skill.LucideIcon className="w-7 h-7 sm:w-8 sm:h-8 text-blue-400 transition-transform duration-300 group-hover:scale-110" />
                ) : (
                  <img 
                    className="w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-300 group-hover:scale-110" 
                    src={skill.icon} 
                    alt={skill.name} 
                  />
                )}
                {skill.name}
              </h3>
              <span className={`px-2.5 py-1 border rounded-full text-[10px] font-semibold tracking-wider ${skill.levelColor}`}>
                {skill.level}
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="h-3 border border-white/5 rounded-full bg-slate-900/60 overflow-hidden p-[2px]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.percentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
              />
            </div>

            {/* tags */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {skill.tags.map((tag, tIndex) => (
                <span 
                  key={tIndex} 
                  className="px-2.5 py-1 border border-white/5 rounded-full text-xs text-gray-400 bg-white/[0.02]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
