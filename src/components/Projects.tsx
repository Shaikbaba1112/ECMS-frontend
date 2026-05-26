import { motion } from 'framer-motion';
import {
  ExternalLink,
  Code2,
  Play,
  Star,
  ChevronRight,
  Mic,
  ShieldCheck,
  Database,
  BarChart3,
  Zap,
} from 'lucide-react';

const Projects = () => {
  const featuredProjects = [
    {
      title: 'ECMS AI Complaint System',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop',
      category: 'AI Powered',
      description:
        'Smart Electricity Complaint Management System with AI voice assistant, real-time complaint tracking, secure authentication, and admin analytics dashboard.',
    },

    {
      title: 'Voice Complaint Assistant',
      image:
        'https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1400&auto=format&fit=crop',
      category: 'Voice Technology',
      description:
        'Advanced voice-enabled complaint registration system using speech recognition and AI-powered interaction.',
    },

    {
      title: 'Realtime Complaint Tracking',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop',
      category: 'Live Monitoring',
      description:
        'Track complaint progress instantly with modern dashboards, live updates, and smart analytics.',
    },

    {
      title: 'Admin Analytics Dashboard',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop',
      category: 'Analytics',
      description:
        'Powerful admin dashboard with charts, statistics, complaint insights, and management tools.',
    },
  ];

  const trending = [
    {
      title: 'AI Voice Complaints',
      image:
        'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200&auto=format&fit=crop',
    },

    {
      title: 'Smart Electricity System',
      image:
        'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1200&auto=format&fit=crop',
    },

    {
      title: 'Admin Monitoring',
      image:
        'https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=1200&auto=format&fit=crop',
    },

    {
      title: 'Secure Authentication',
      image:
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop',
    },

    {
      title: 'Realtime Tracking',
      image:
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const features = [
    {
      icon: Mic,
      title: 'Voice AI',
    },

    {
      icon: Database,
      title: 'Realtime Data',
    },

    {
      icon: ShieldCheck,
      title: 'Secure Access',
    },

    {
      icon: BarChart3,
      title: 'Admin Analytics',
    },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#050816] text-white py-24"
    >
      {/* ===== BACKGROUND ===== */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-600/20 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/20 blur-[140px] rounded-full"></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:45px_45px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== HERO ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-pink-500/10 border border-pink-500/20 backdrop-blur-xl mb-8">
            <Zap className="text-pink-400" size={18} />

            <span className="text-pink-300 text-sm font-semibold tracking-widest uppercase">
              ECMS Projects
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl font-black leading-tight">
            Smart Electricity
            <span className="block bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Complaint System
            </span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl leading-relaxed">
            ECMS is a futuristic Electricity Complaint
            Management System developed using MongoDB,
            Express.js, React.js, and Node.js with AI
            voice assistant integration, realtime tracking,
            admin analytics, secure authentication, and
            modern user experience.
          </p>
        </motion.div>

        {/* ===== WOW SCROLL ===== */}
        <div className="mb-24 overflow-hidden">
          <div className="flex gap-6 animate-[scroll_28s_linear_infinite] w-max">
            {[...trending, ...trending].map(
              (item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.06,
                    y: -10,
                  }}
                  className="relative min-w-[300px] h-[430px] rounded-[32px] overflow-hidden group border border-white/10 cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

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
                        className="text-yellow-400"
                        size={18}
                        fill="#facc15"
                      />

                      <span className="text-yellow-300 text-sm font-semibold">
                        Trending ECMS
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

        {/* ===== FEATURES ===== */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.04,
              }}
              className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center mb-5">
                  <item.icon
                    size={30}
                    className="text-white"
                  />
                </div>

                <h3 className="text-2xl font-black">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ===== FEATURED PROJECTS ===== */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-4xl font-black">
              ECMS Features
            </h3>

            <button className="text-pink-400 font-semibold flex items-center gap-2 hover:gap-4 transition-all">
              View All
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.02,
                }}
                className="relative overflow-hidden rounded-[36px] bg-white/5 border border-white/10 backdrop-blur-2xl group"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden h-[350px]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

                  <div className="absolute top-5 left-5 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-bold">
                    {project.category}
                  </div>

                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    className="absolute top-5 right-5 w-14 h-14 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 flex items-center justify-center"
                  >
                    <Play
                      size={24}
                      className="text-white ml-1"
                      fill="white"
                    />
                  </motion.div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-4xl font-black mb-3">
                      {project.title}
                    </h3>

                    <p className="text-gray-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="p-6 flex flex-wrap gap-4">
                  <motion.button
                    whileHover={{
                      scale: 1.06,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-cyan-500 px-6 py-3 rounded-full font-bold shadow-xl"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </motion.button>

                  <motion.button
                    whileHover={{
                      scale: 1.06,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="flex items-center gap-2 border border-white/20 bg-white/5 px-6 py-3 rounded-full font-bold backdrop-blur-xl hover:bg-white/10"
                  >
                    <Code2 size={18} />
                    Source Code
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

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
              className="text-5xl font-black mb-6"
            >
              Welcome To ECMS Future Platform
            </motion.h3>

            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-8">
              Experience next-generation electricity
              complaint management with AI voice assistant,
              realtime tracking, smart dashboards, secure
              authentication, and futuristic UI animations.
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

export default Projects;