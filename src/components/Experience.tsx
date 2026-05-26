import { motion } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Play,
  Flame,
  Star,
  ChevronRight,
  Mic,
  ShieldCheck,
  Database,
  BarChart3,
  Zap,
  Sparkles,
  Cpu,
  Radio,
} from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'ECMS AI Complaint Platform',
      company: 'Electricity Complaint Management System',
      period: '2026 – Present',
      location: 'Hyderabad, India',
      type: 'AI Powered',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop',
      description:
        'A futuristic MERN Stack electricity complaint platform with cinematic UI, realtime complaint tracking, AI voice assistant integration, secure authentication, and powerful admin analytics dashboard.',
      achievements: [
        'Developed complete MERN Stack architecture using MongoDB, Express.js, React.js, and Node.js',
        'Integrated AI-powered voice complaint registration using speech recognition',
        'Built realtime complaint tracking system with smart status updates',
        'Designed modern admin analytics dashboard with complaint insights and monitoring',
      ],
      technologies: [
        'React.js',
        'Node.js',
        'MongoDB',
        'Express.js',
        'Tailwind CSS',
        'Framer Motion',
        'Speech Recognition',
        'JWT Authentication',
      ],
    },
  ];

  const highlights = [
    {
      icon: Mic,
      title: 'Voice AI',
      desc: 'Smart voice complaint registration',
    },

    {
      icon: Database,
      title: 'Realtime Tracking',
      desc: 'Live complaint monitoring system',
    },

    {
      icon: ShieldCheck,
      title: 'Secure Access',
      desc: 'Protected authentication system',
    },

    {
      icon: BarChart3,
      title: 'Admin Analytics',
      desc: 'Advanced complaint insights',
    },
  ];

  const trendingCards = [
    {
      title: 'AI Voice Assistant',
      image:
        'https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1200&auto=format&fit=crop',
    },

    {
      title: 'Realtime Monitoring',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    },

    {
      title: 'Smart Dashboard',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    },

    {
      title: 'Electricity Automation',
      image:
        'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#050816] py-24 text-white"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-[140px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:45px_45px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= HERO ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-pink-500/10 border border-pink-500/20 backdrop-blur-xl mb-8">
            <Flame className="text-pink-400" size={18} />

            <span className="text-pink-300 uppercase tracking-[4px] text-sm font-bold">
              ECMS Experience
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl font-black leading-tight">
            Future Of
            <span className="block bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Smart Electricity
            </span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl leading-relaxed">
            Explore cinematic UI animations, immersive
            realtime dashboards, futuristic AI complaint
            systems, and premium MERN Stack experiences
            built for the next generation electricity
            management platform.
          </p>
        </motion.div>

        {/* ================= WOW SCROLL ================= */}
        <div className="mb-24 overflow-hidden">
          <div className="flex gap-6 animate-[scroll_28s_linear_infinite] w-max">
            {[...trendingCards, ...trendingCards].map(
              (item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.06,
                    y: -10,
                  }}
                  className="relative min-w-[300px] h-[430px] rounded-[35px] overflow-hidden border border-white/10 group cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    className="absolute top-5 right-5 w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/20 flex items-center justify-center"
                  >
                    <Play
                      size={24}
                      className="text-white ml-1"
                      fill="white"
                    />
                  </motion.div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Star
                        size={18}
                        className="text-yellow-400"
                        fill="#facc15"
                      />

                      <span className="text-yellow-300 text-sm font-semibold">
                        Trending Technology
                      </span>
                    </div>

                    <h3 className="text-3xl font-black mb-4">
                      {item.title}
                    </h3>

                    <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black font-bold hover:bg-pink-500 hover:text-white transition-all duration-300">
                      Explore
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>

        {/* ================= FEATURE COMPONENTS ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.04,
              }}
              className="relative overflow-hidden rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-2xl p-8 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center mb-5">
                  <item.icon
                    size={30}
                    className="text-white"
                  />
                </div>

                <h3 className="text-2xl font-black mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-400">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= EXPERIENCE CARD ================= */}
        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.01,
              }}
              className="relative overflow-hidden rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-3xl group"
            >
              {/* IMAGE */}
              <div className="relative h-[420px] overflow-hidden">
                <motion.img
                  animate={{
                    scale: [1, 1.04, 1],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                  }}
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-black/30 to-transparent"></div>

                {/* FLOATING BADGE */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute top-6 right-6 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-black shadow-2xl"
                >
                  AI Powered ⚡
                </motion.div>

                {/* CONTENT */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="text-pink-400" />

                    <span className="text-pink-300 uppercase tracking-[4px] text-sm font-bold">
                      Premium MERN Platform
                    </span>
                  </div>

                  <h3 className="text-5xl font-black mb-4">
                    {exp.title}
                  </h3>

                  <p className="text-gray-300 text-lg max-w-3xl leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>

              {/* DETAILS */}
              <div className="p-10">
                {/* TOP */}
                <div className="flex flex-wrap items-center justify-between gap-5 mb-10">
                  <div>
                    <h3 className="text-3xl font-black mb-2">
                      {exp.company}
                    </h3>

                    <p className="text-cyan-400 text-lg font-semibold">
                      Next Generation Electricity System
                    </p>
                  </div>

                  <div className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500/20 to-cyan-500/20 border border-white/10 backdrop-blur-xl">
                    <span className="font-bold text-white">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* INFO */}
                <div className="flex flex-wrap gap-8 mb-10 text-gray-400">
                  <div className="flex items-center gap-3">
                    <Calendar
                      size={20}
                      className="text-cyan-400"
                    />

                    {exp.period}
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin
                      size={20}
                      className="text-cyan-400"
                    />

                    {exp.location}
                  </div>
                </div>

                {/* ACHIEVEMENTS */}
                <div className="mb-12">
                  <h4 className="text-3xl font-black mb-8">
                    Key Features
                  </h4>

                  <div className="grid md:grid-cols-2 gap-6">
                    {exp.achievements.map(
                      (achievement, i) => (
                        <motion.div
                          key={i}
                          whileHover={{
                            y: -6,
                            scale: 1.02,
                          }}
                          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                          <div className="relative z-10 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center shrink-0">
                              <Cpu
                                size={22}
                                className="text-white"
                              />
                            </div>

                            <p className="text-gray-300 leading-relaxed">
                              {achievement}
                            </p>
                          </div>
                        </motion.div>
                      )
                    )}
                  </div>
                </div>

                {/* TECH STACK */}
                <div className="mb-10">
                  <h4 className="text-3xl font-black mb-8">
                    Technology Stack
                  </h4>

                  <div className="flex flex-wrap gap-4">
                    {exp.technologies.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{
                          scale: 0,
                        }}
                        whileInView={{
                          scale: 1,
                        }}
                        transition={{
                          delay: i * 0.08,
                        }}
                        whileHover={{
                          scale: 1.1,
                          y: -4,
                        }}
                        className="px-5 py-3 rounded-full bg-gradient-to-r from-pink-500/10 to-cyan-500/10 border border-white/10 text-white font-semibold backdrop-blur-xl"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* STATS */}
                <div className="grid sm:grid-cols-3 gap-6">
                  {[
                    {
                      icon: Radio,
                      value: '24/7',
                      label: 'Realtime Tracking',
                    },

                    {
                      icon: Zap,
                      value: 'AI',
                      label: 'Voice Assistant',
                    },

                    {
                      icon: ShieldCheck,
                      value: '100%',
                      label: 'Secure Platform',
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{
                        y: -8,
                        scale: 1.03,
                      }}
                      className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 text-center group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                      <div className="relative z-10">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center mb-5">
                          <item.icon
                            size={30}
                            className="text-white"
                          />
                        </div>

                        <h3 className="text-4xl font-black mb-2">
                          {item.value}
                        </h3>

                        <p className="text-gray-400">
                          {item.label}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="relative overflow-hidden mt-24 rounded-[40px] bg-gradient-to-r from-pink-600/20 via-purple-500/20 to-cyan-500/20 border border-white/10 backdrop-blur-3xl p-14 text-center"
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
              className="text-5xl font-black mb-6"
            >
              Welcome To ECMS Future
            </motion.h3>

            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-10">
              Experience cinematic UI design, futuristic
              MERN Stack architecture, AI-powered complaint
              systems, and immersive realtime dashboards
              inspired by premium entertainment platforms.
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
              Launch ECMS
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ================= SCROLL ANIMATION ================= */}
      <style >{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;