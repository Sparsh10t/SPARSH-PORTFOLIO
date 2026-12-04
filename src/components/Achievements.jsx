import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, ExternalLink } from 'lucide-react';

export default function Achievements() {
  const achievementsData = [
    {
      title: 'Flipkart GRiD-8.0',
      detail: 'Selected for Round 2 of the national engineering hiring challenge.',
      badge: 'National Challenge',
    },
    {
      title: '200+ DSA Problems Solved',
      detail: 'Solved 200+ Data Structures & Algorithms problems across LeetCode, GeeksforGeeks, and Codeforces.',
      badge: 'Problem Solving',
    },
    {
      title: 'Smart India Hackathon (SIH)',
      detail: 'Selected twice in Smart India Hackathon internal rounds at the college level.',
      badge: 'Hackathon',
    },
    {
      title: 'Competitive Programming',
      detail: 'LeetCode contest rating 1300+ and Codeforces rating 1000+.',
      badge: 'Ratings',
    },
  ];

  const certificationsData = [
    {
      title: "Insomnia'26 – IITR (2026)",
      issuer: 'IIT Roorkee',
      detail: 'Participated in the coding competition organized by IIT Roorkee.',
      link: 'https://drive.google.com/file/d/1fddVvYMVthLUDQ335_ELyq-Q4NG65PQn/view?usp=drivesdk',
    },
    {
      title: 'Cyber Security Awareness Quiz – IITK (2026)',
      issuer: 'IIT Kanpur',
      detail: 'Successfully completed the cyber security awareness quiz.',
      link: 'https://drive.google.com/file/d/1skX-QHFFPlVeH9UmCknmE2CWLq4wHiN9/view?usp=drivesdk',
    },
  ];

  return (
    <section id="achievements" className="max-w-7xl mx-auto px-6 py-24 relative">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-center text-4xl md:text-5xl font-extrabold leading-tight mb-20 bg-gradient-to-r from-gray-100 via-gray-200 to-blue-400 bg-clip-text text-transparent"
      >
        Achievements & Certifications
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Achievements Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-white">Achievements</h3>
          </div>

          <div className="space-y-4">
            {achievementsData.map((item, index) => (
              <div
                key={index}
                className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-lg font-bold text-gray-100">{item.title}</h4>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 shrink-0">
                    {item.badge}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-white">Certifications</h3>
          </div>

          <div className="space-y-4">
            {certificationsData.map((cert, index) => (
              <div
                key={index}
                className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold text-gray-100">{cert.title}</h4>
                    <p className="text-xs font-semibold text-blue-400 mt-0.5">{cert.issuer}</p>
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-blue-600/90 hover:bg-blue-500 transition-colors shrink-0"
                  >
                    <span>Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{cert.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
