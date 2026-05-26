import { motion } from 'framer-motion';
import {
  Award,
  Trophy,
  ShieldCheck,
  Zap,
  BellRing,
  Database,
  Users,
} from 'lucide-react';

const Achievements = () => {
  const certifications = [
    {
      title: 'Voice Enabled Complaint System',
      provider: 'ECMS Innovation',
      date: '2026',
      type: 'AI Powered',
      featured: true,
      description:
        'Integrated speech recognition and voice interaction for easy electricity complaint registration.',
    },

    {
      title: 'Real-Time Complaint Tracking',
      provider: 'ECMS Services',
      date: '2026',
      type: 'Smart Feature',
      featured: true,
      description:
        'Developed a smart complaint tracking system with instant status updates and transparent monitoring.',
    },

    {
      title: 'Excel & JSON Data Management',
      provider: 'ECMS Database',
      date: '2026',
      type: 'Secure Storage',
      featured: false,
      description:
        'Stored and managed complaint records efficiently using Excel sheets and JSON-based structured storage.',
    },
  ];

  const achievements = [
    {
      icon: BellRing,
      title: '24/7 Complaint Registration',
      desc:
        'Users can register electricity complaints anytime using voice commands or manual forms.',
      date: '2026',
    },

    {
      icon: ShieldCheck,
      title: 'Secure Complaint Management',
      desc:
        'Implemented secure complaint handling with proper data management and complaint history tracking.',
      date: '2026',
    },

    {
      icon: Database,
      title: 'Smart Data Storage',
      desc:
        'Integrated Excel and JSON storage systems for organized complaint records and fast retrieval.',
      date: '2026',
    },

    {
      icon: Users,
      title: 'User Friendly Interface',
      desc:
        'Designed a simple and modern interface for citizens to submit and monitor electricity complaints easily.',
      date: '2026',
    },
  ];

  const summary = [
    { label: 'Core Features', value: '10+' },
    { label: 'Modules', value: '6' },
    { label: 'Achievements', value: '4' },
  ];

  return (
    <motion.section
      id="achievements"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 bg-[#050816]"
    >
      {/* ===== BACKGROUND EFFECTS ===== */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-500/20 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full"></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:45px_45px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ===== HEADING ===== */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 backdrop-blur-xl mb-8">
            <Zap className="text-pink-400" size={18} />

            <span className="text-pink-300 text-sm font-bold tracking-widest uppercase">
              ECMS Smart Project Achievements
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl font-black text-white leading-tight max-w-5xl">
            Electricity Complaint
            <span className="block bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Management System
            </span>
          </h2>

          <p className="mt-8 text-gray-400 text-lg max-w-3xl leading-relaxed">
            A futuristic AI-powered Electricity Complaint
            Management System designed to simplify complaint
            registration, complaint tracking and electricity
            service management using modern smart technologies.
          </p>
        </motion.div>

        {/* ===== CERTIFICATIONS / FEATURES ===== */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <Award className="text-cyan-400 w-10 h-10" />

            <h3 className="text-4xl font-black text-white">
              ECMS Core Features
            </h3>
          </div>

          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.02,
                  y: -6,
                }}
                className={`relative overflow-hidden rounded-[32px] border backdrop-blur-3xl p-8 group ${
                  cert.featured
                    ? 'bg-gradient-to-r from-pink-500/10 to-cyan-500/10 border-cyan-400/20'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                {/* Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-pink-500/10 to-cyan-500/10"></div>

                <div className="relative z-10">
                  <div className="flex flex-wrap justify-between gap-5 mb-6">
                    <div>
                      <h4 className="text-3xl font-black text-white mb-2">
                        {cert.title}
                      </h4>

                      <p className="text-cyan-300 font-semibold">
                        {cert.provider}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <span className="px-4 py-2 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-300 text-sm font-bold">
                        {cert.type}
                      </span>

                      <span className="text-gray-400 text-sm">
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed text-lg mb-6">
                    {cert.description}
                  </p>

                  <motion.button
                    whileHover={{
                      scale: 1.06,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-2xl"
                  >
                    Explore Feature
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== ACHIEVEMENT CARDS ===== */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <Trophy className="text-yellow-400 w-10 h-10" />

            <h3 className="text-4xl font-black text-white">
              Project Highlights
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="relative overflow-hidden rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-3xl p-8 group"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-pink-500/10 to-cyan-500/10"></div>

                <div className="relative z-10">
                  <motion.div
                    whileHover={{
                      rotate: 10,
                      scale: 1.1,
                    }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-500 flex items-center justify-center mb-6 shadow-2xl"
                  >
                    <achievement.icon className="text-white w-8 h-8" />
                  </motion.div>

                  <h4 className="text-2xl font-black text-white mb-4">
                    {achievement.title}
                  </h4>

                  <p className="text-gray-300 leading-relaxed mb-5">
                    {achievement.desc}
                  </p>

                  <span className="text-cyan-300 text-sm">
                    {achievement.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== STATS ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {summary.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="relative overflow-hidden rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-3xl p-10 text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-cyan-500/10"></div>

              <div className="relative z-10">
                <motion.div
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="text-6xl font-black bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent mb-3"
                >
                  {stat.value}
                </motion.div>

                <p className="text-gray-400 text-lg">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ===== CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-pink-600/20 via-purple-500/20 to-cyan-500/20 border border-white/10 backdrop-blur-3xl p-14 text-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)]"></div>

          <div className="relative z-10">
            <motion.h3
              animate={{
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="text-5xl font-black text-white mb-6"
            >
              Smart Electricity Complaint Solution
            </motion.h3>

            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-10">
              ECMS provides an intelligent digital platform for
              managing electricity complaints efficiently using
              voice interaction, smart tracking and secure data
              management systems.
            </p>

            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="px-10 py-4 rounded-full bg-white text-black font-black text-lg hover:bg-pink-500 hover:text-white transition-all duration-300 shadow-2xl"
            >
              View ECMS Project
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Achievements;