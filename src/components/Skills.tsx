import { motion } from 'framer-motion';
import {
  Play,
  Sparkles,
  Flame,
  ChevronRight,
  Star,
  Zap,
  ShieldCheck,
  Mic,
  Database,
  BellRing,
  FileText,
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      category: 'ECMS Voice Complaint System',
      subtitle: 'AI-powered electricity complaint platform',
      icon: Mic,
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
      skills: [
        'Voice Recognition',
        'Complaint Registration',
        'Text To Speech',
        'Real-Time Assistance',
        'AI Interaction',
      ],
    },

    {
      category: 'Smart Complaint Management',
      subtitle: 'Digital electricity issue handling',
      icon: FileText,
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
      skills: [
        'Complaint Tracking',
        'Issue Monitoring',
        'Consumer Support',
        'Fast Resolution',
        'Service Dashboard',
      ],
    },

    {
      category: 'Database & Analytics',
      subtitle: 'Secure storage and smart insights',
      icon: Database,
      image:
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
      skills: [
        'Excel Storage',
        'JSON Database',
        'Data Reports',
        'Consumer Records',
        'Analytics Dashboard',
      ],
    },

    {
      category: 'Smart Notification System',
      subtitle: 'Real-time alerts & updates',
      icon: BellRing,
      image:
        'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop',
      skills: [
        'Instant Alerts',
        'Status Updates',
        'SMS Notifications',
        'Smart Response',
        'Customer Engagement',
      ],
    },
  ];

  const features = [
    'Voice Complaint Registration',
    'AI Complaint Assistant',
    'Smart Electricity Monitoring',
    'Real-Time Updates',
    'Complaint Analytics',
    '24/7 Consumer Support',
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050816] text-white py-24"
    >
      {/* ===== PREMIUM BACKGROUND ===== */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-600/20 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full"></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="absolute top-20 left-20 w-3 h-3 rounded-full bg-pink-400 animate-ping"></div>

        <div className="absolute bottom-20 right-20 w-4 h-4 rounded-full bg-cyan-400 animate-bounce"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== HERO SECTION ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-8 backdrop-blur-xl">
            <Flame className="text-pink-400" size={18} />

            <span className="text-pink-300 text-sm font-bold uppercase tracking-widest">
              ECMS Premium Experience
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl font-black leading-tight max-w-5xl">
            Electricity Complaint
            <span className="block bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Management System
            </span>
          </h2>

          <p className="mt-8 text-gray-400 text-lg leading-relaxed max-w-3xl">
            Experience futuristic electricity complaint management
            with AI-powered voice interaction, smart analytics,
            real-time monitoring and cinematic UI inspired by
            premium streaming platforms like JioHotstar.
          </p>
        </motion.div>

        {/* ===== WOW HORIZONTAL SCROLL ===== */}
        <div className="mb-24 overflow-hidden">
          <div className="flex gap-6 animate-[scroll_30s_linear_infinite] w-max">
            {[...features, ...features].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.08,
                  y: -10,
                }}
                className="min-w-[300px] rounded-[30px] bg-white/5 border border-white/10 backdrop-blur-2xl px-8 py-8 group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-500 flex items-center justify-center shadow-2xl">
                    <Sparkles className="text-white" size={24} />
                  </div>

                  <Play
                    className="text-white opacity-60 group-hover:opacity-100 transition"
                    fill="white"
                  />
                </div>

                <h3 className="text-2xl font-black mb-3">
                  {item}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  Smart electricity complaint management with
                  futuristic UI, AI automation and real-time
                  consumer support experience.
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== FEATURE CARDS ===== */}
        <div className="grid lg:grid-cols-2 gap-10 mb-24">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.12,
                duration: 0.7,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className="relative overflow-hidden rounded-[38px] bg-white/5 border border-white/10 backdrop-blur-3xl group"
            >
              {/* IMAGE */}
              <div className="relative h-[350px] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.category}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute top-6 right-6 w-16 h-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl flex items-center justify-center"
                >
                  <category.icon
                    className="text-cyan-300"
                    size={30}
                  />
                </motion.div>

                <div className="absolute top-6 left-6 px-5 py-2 rounded-full bg-pink-500 text-white text-sm font-bold shadow-xl">
                  ECMS Module
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Star
                      className="text-yellow-400"
                      fill="#facc15"
                      size={18}
                    />

                    <span className="text-yellow-300 font-semibold text-sm">
                      Smart Electricity Platform
                    </span>
                  </div>

                  <h3 className="text-4xl font-black mb-3">
                    {category.category}
                  </h3>

                  <p className="text-gray-300 text-lg">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8">
                <div className="flex flex-wrap gap-3 mb-8">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{
                        scale: 0,
                      }}
                      whileInView={{
                        scale: 1,
                      }}
                      transition={{
                        delay: i * 0.05,
                      }}
                      whileHover={{
                        scale: 1.08,
                        y: -3,
                      }}
                      className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-sm backdrop-blur-xl cursor-pointer hover:border-cyan-400/50 transition"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-bold shadow-2xl"
                  >
                    <Play size={18} fill="white" />
                    Explore Module
                  </motion.button>

                  <motion.button
                    whileHover={{
                      scale: 1.05,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="flex items-center gap-2 border border-white/20 bg-white/5 px-6 py-3 rounded-full font-bold backdrop-blur-xl hover:bg-white/10"
                  >
                    Details
                    <ChevronRight size={18} />
                  </motion.button>
                </div>
              </div>

              <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-cyan-500/10 rounded-full blur-3xl"></div>
            </motion.div>
          ))}
        </div>

        {/* ===== WOW PREMIUM BANNER ===== */}
        <motion.div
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
          className="relative overflow-hidden rounded-[42px] bg-gradient-to-r from-pink-600/20 via-purple-500/20 to-cyan-500/20 border border-white/10 backdrop-blur-3xl p-12 mb-20"
        >
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=1200&auto=format&fit=crop"
              alt="tech"
              className="w-full h-full object-cover opacity-20"
            />

            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-500 flex items-center justify-center shadow-2xl"
              >
                <Zap className="text-white" size={30} />
              </motion.div>

              <div>
                <h3 className="text-4xl font-black">
                  ECMS Smart Platform
                </h3>

                <p className="text-cyan-300">
                  AI-powered electricity complaint solution
                </p>
              </div>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mb-10">
              ECMS helps users register electricity complaints
              using voice commands, track issues in real-time,
              store data securely and provide faster service
              resolution with intelligent automation.
            </p>

            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  title: 'Fast Complaint Resolution',
                  icon: Zap,
                },
                {
                  title: 'Secure Data Storage',
                  icon: ShieldCheck,
                },
                {
                  title: 'AI Voice Assistant',
                  icon: Sparkles,
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.05,
                    y: -6,
                  }}
                  className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6"
                >
                  <item.icon
                    className="text-cyan-300 mb-4"
                    size={32}
                  />

                  <h4 className="text-xl font-bold mb-2">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 text-sm">
                    Intelligent electricity complaint management
                    powered by modern AI technologies.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ===== CTA ===== */}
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
          className="relative overflow-hidden rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-3xl p-14 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10"></div>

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
              Experience Smart Electricity Management
            </motion.h3>

            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-10">
              Discover futuristic complaint management with
              AI-powered voice interaction, real-time analytics,
              secure data handling and cinematic user experience.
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

      {/* ===== SCROLL ANIMATION ===== */}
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

export default Skills;