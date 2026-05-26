import { motion } from 'framer-motion';
import {
  Database,
  Mic,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';

const About = () => {
  const skills = [
    {
      icon: Database,
      title: 'Complaint Management',
      desc: 'Register, manage, and track electricity complaints in real-time through a smart digital platform.',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
    },

    {
      icon: Mic,
      title: 'Voice Assistant',
      desc: 'Users can register complaints using speech recognition and receive smart voice responses instantly.',
      image:
        'https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=1200&auto=format&fit=crop',
    },

    {
      icon: ShieldCheck,
      title: 'Secure Authentication',
      desc: 'Advanced JWT authentication and encrypted passwords provide strong security and protected access.',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    },

    {
      icon: BarChart3,
      title: 'Admin Analytics',
      desc: 'Admins can monitor complaints, update statuses, assign priorities, and analyze reports efficiently.',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const stats = [
    {
      label: 'MERN Modules',
      value: '5+',
    },

    {
      label: 'REST APIs',
      value: '20+',
    },

    {
      label: 'Voice Features',
      value: 'AI',
    },

    {
      label: 'Realtime Tracking',
      value: '24/7',
    },
  ];

  const technologies = [
    'MongoDB',
    'Express.js',
    'React.js',
    'Node.js',
    'JWT',
    'Voice AI',
    'REST APIs',
    'Cloud Ready',
  ];

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden py-28 px-4 sm:px-6 lg:px-8 bg-black"
    >
      {/* AMAZING MULTI COLOR BACKGROUND */}

      {/* RED GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute top-[-150px] left-[-120px] w-[450px] h-[450px] bg-red-500/30 rounded-full blur-[130px]"
      />

      {/* YELLOW GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="absolute top-[30%] right-[-100px] w-[400px] h-[400px] bg-yellow-400/20 rounded-full blur-[120px]"
      />

      {/* GREEN GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
        }}
        className="absolute bottom-[-180px] left-[20%] w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[140px]"
      />

      {/* BLUE GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          x: [0, -40, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
        }}
        className="absolute bottom-[-180px] right-[-120px] w-[500px] h-[500px] bg-blue-500/30 rounded-full blur-[150px]"
      />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:45px_45px]"></div>

      {/* FLOATING LIGHTS */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute top-32 left-24 w-5 h-5 bg-red-400 rounded-full blur-sm"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute top-60 right-40 w-6 h-6 bg-yellow-400 rounded-full blur-sm"
      />

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute bottom-40 left-1/3 w-4 h-4 bg-green-400 rounded-full blur-sm"
      />

      <motion.div
        animate={{
          y: [0, 25, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute bottom-28 right-20 w-5 h-5 bg-blue-400 rounded-full blur-sm"
      />

      <div className="relative max-w-7xl mx-auto z-10">
        {/* HEADING */}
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
            duration: 1,
          }}
          className="text-center mb-24"
        >
          <motion.h2
            animate={{
              backgroundPosition: [
                '0% 50%',
                '100% 50%',
                '0% 50%',
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
            className="text-6xl md:text-8xl font-black bg-gradient-to-r from-red-500 via-green-400 to-blue-500 bg-[length:400%_400%] bg-clip-text text-transparent mb-8"
          >
            ECMS
          </motion.h2>

          <p className="text-gray-300 text-xl leading-relaxed max-w-4xl mx-auto">
            A futuristic Electricity Complaint Management System
            powered by MERN Stack, Voice AI, Secure Authentication,
            Real-Time Tracking, and Smart Analytics Dashboard.
          </p>

          <motion.div
            animate={{
              width: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="h-[6px] max-w-sm mx-auto rounded-full bg-gradient-to-r from-red-500 via-green-400 to-blue-500 mt-10"
          />
        </motion.div>

        {/* MAIN SECTION */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* LEFT SIDE */}
          <motion.div
            initial={{
              x: -80,
              opacity: 0,
            }}
            whileInView={{
              x: 0,
              opacity: 1,
            }}
            transition={{
              duration: 1,
            }}
            className="relative"
          >
            <motion.div
              whileHover={{
                y: -10,
                scale: 1.01,
              }}
              className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-3xl shadow-[0_0_80px_rgba(255,0,0,0.2)]"
            >
              {/* Animated Border */}
              <motion.div
                animate={{
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute inset-0 rounded-[40px] border-2 border-transparent bg-gradient-to-r from-red-500 via-green-400 to-blue-500 opacity-40"
              />

              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <motion.img
                  whileHover={{
                    scale: 1.1,
                  }}
                  transition={{
                    duration: 0.8,
                  }}
                  src="https://images.unsplash.com/photo-1413882353314-73389f63b6fd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxlY3RyaWNpdHl8ZW58MHx8MHx8fDA%3D"
                  alt="ECMS"
                  className="w-full h-[400px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

                {/* GLASS CARD */}
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                  className="absolute bottom-6 left-6 right-6 bg-white/10 border border-white/20 backdrop-blur-2xl rounded-3xl p-6"
                >
                  <h3 className="text-3xl font-black bg-gradient-to-r from-red-400 via-green-400 to-blue-400 bg-clip-text text-transparent mb-3">
                    Smart Electricity Platform ⚡
                  </h3>

                  <p className="text-gray-200 leading-relaxed">
                    Real-time complaint tracking, AI voice support,
                    analytics dashboard, and secure authentication.
                  </p>
                </motion.div>
              </div>

              {/* CONTENT */}
              <div className="p-8">
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  ECMS transforms traditional electricity complaint
                  systems into a modern digital experience with AI,
                  automation, security, and real-time management.
                </p>

                {/* TECH TAGS */}
                <div className="flex flex-wrap gap-4">
                  {technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{
                        scale: 0,
                        opacity: 0,
                      }}
                      whileInView={{
                        scale: 1,
                        opacity: 1,
                      }}
                      transition={{
                        delay: index * 0.08,
                      }}
                      whileHover={{
                        scale: 1.12,
                        y: -5,
                      }}
                      className="px-5 py-3 rounded-full bg-gradient-to-r from-red-500/20 via-green-400/20 to-blue-500/20 border border-white/10 text-white font-semibold shadow-2xl cursor-pointer"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* STATS */}
          <motion.div
            initial={{
              x: 80,
              opacity: 0,
            }}
            whileInView={{
              x: 0,
              opacity: 1,
            }}
            transition={{
              duration: 1,
            }}
            className="grid grid-cols-2 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{
                  scale: 1.08,
                  y: -12,
                }}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.15,
                }}
                className="relative overflow-hidden rounded-[35px] bg-white/5 border border-white/10 backdrop-blur-2xl p-8 flex flex-col justify-center items-center text-center shadow-[0_0_60px_rgba(255,255,255,0.08)]"
              >
                {/* MULTI COLOR GLOW */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-green-400/10 to-blue-500/10"></div>

                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute w-44 h-44 rounded-full border border-yellow-400/20"
                />

                <motion.h1
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="text-6xl font-black bg-gradient-to-r from-red-500 via-green-400 to-blue-500 bg-clip-text text-transparent mb-4"
                >
                  {stat.value}
                </motion.h1>

                <p className="text-gray-300 text-sm uppercase tracking-widest">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* FEATURE CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{
                y: 60,
                opacity: 0,
              }}
              whileInView={{
                y: 0,
                opacity: 1,
              }}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
              }}
              whileHover={{
                y: -15,
                scale: 1.04,
              }}
              className="group relative overflow-hidden rounded-[35px] bg-white/5 border border-white/10 backdrop-blur-2xl"
            >
              {/* WOW MULTICOLOR GLOW */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-green-400/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition duration-700"></div>

              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <motion.img
                  whileHover={{
                    scale: 1.15,
                  }}
                  transition={{
                    duration: 0.8,
                  }}
                  src={skill.image}
                  alt={skill.title}
                  className="w-full h-60 object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>

                {/* ICON */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    rotate: [0, 8, -8, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                  }}
                  className="absolute bottom-5 left-5 w-16 h-16 rounded-2xl bg-gradient-to-r from-red-500 via-green-400 to-blue-500 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                >
                  <skill.icon className="w-8 h-8 text-white" />
                </motion.div>
              </div>

              {/* CONTENT */}
              <div className="relative p-7">
                <h3 className="text-2xl font-black bg-gradient-to-r from-red-400 via-green-400 to-blue-400 bg-clip-text text-transparent mb-4">
                  {skill.title}
                </h3>

                <p className="text-gray-300 leading-relaxed text-sm">
                  {skill.desc}
                </p>

                {/* ANIMATED LINE */}
                <motion.div
                  initial={{
                    width: 0,
                  }}
                  whileHover={{
                    width: '100%',
                  }}
                  className="h-[5px] rounded-full bg-gradient-to-r from-red-500 via-green-400 to-blue-500 mt-7"
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default About;