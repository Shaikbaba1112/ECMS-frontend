import { motion } from 'framer-motion';
import {
  FileText,
  Mic,
  ShieldCheck,
  BarChart3,
  Zap,
  Mail,
  User,
  Code2,
  MapPin,
  Clock3,
  Star,
} from 'lucide-react';

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative overflow-hidden min-h-screen bg-[#fff5f7] pt-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Zomato Inspired Red Glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute -top-40 -left-32 w-[500px] h-[500px] bg-red-500/20 rounded-full blur-[120px]"
        />

        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, -30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
          }}
          className="absolute bottom-[-200px] right-[-150px] w-[550px] h-[550px] bg-pink-400/20 rounded-full blur-[140px]"
        />

        {/* Food App Style Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-rose-50 to-red-100"></div>

        {/* Floating Shapes */}
        <div className="absolute top-20 left-20 w-5 h-5 rounded-full bg-red-400 animate-ping"></div>

        <div className="absolute bottom-24 right-24 w-4 h-4 rounded-full bg-pink-500 animate-bounce"></div>

        <div className="absolute top-1/2 left-1/3 w-3 h-3 rounded-full bg-red-300 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{
            x: -80,
            opacity: 0,
          }}
          animate={{
            x: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1,
          }}
        >
          {/* TOP BADGE */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="inline-flex items-center gap-3 bg-white shadow-xl border border-red-100 rounded-full px-6 py-3 mb-8"
          >
            <Zap
              className="text-red-500"
              size={22}
            />

            <span className="text-red-500 font-bold tracking-wide">
              Electricity Complaint Management System ⚡
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
            }}
            className="text-5xl sm:text-7xl font-black leading-tight mb-6 text-gray-900"
          >
            Electricity
            <span className="block text-red-500">
              Complaint System
            </span>
          </motion.h1>

          {/* SUBTITLE */}
          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.4,
            }}
            className="text-2xl font-semibold text-gray-700 mb-6"
          >
            Fast • Smart • AI Powered ⚡
          </motion.p>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.6,
            }}
            className="text-gray-600 text-lg leading-relaxed mb-10 max-w-2xl"
          >
            Experience the next generation Electricity
            Complaint Management System built using MERN
            Stack. Register complaints instantly, track
            electricity issues in real-time, use AI voice
            assistant support, and enjoy secure smart
            management through a beautiful digital platform.
          </motion.p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mb-12">
            {/* PRIMARY BUTTON */}
            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.08,
                y: -5,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="group relative overflow-hidden bg-red-500 text-white px-8 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(239,68,68,0.4)]"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition"></div>

              <div className="relative flex items-center gap-3">
                <Mail size={22} />
                Register Complaint
              </div>
            </motion.a>

            {/* SECONDARY BUTTON */}
            <motion.a
              href="#projects"
              whileHover={{
                scale: 1.08,
                y: -5,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="group flex items-center gap-3 bg-white border border-red-200 text-red-500 px-8 py-4 rounded-2xl font-bold shadow-lg"
            >
              <FileText size={22} />
              Explore Features
            </motion.a>
          </div>

          {/* QUICK INFO */}
          <div className="flex flex-wrap gap-4 mb-12">
            {[
              {
                icon: Clock3,
                title: '24/7 Tracking',
              },
              {
                icon: ShieldCheck,
                title: 'Secure Access',
              },
              {
                icon: Star,
                title: 'AI Assistant',
              },
              {
                icon: MapPin,
                title: 'Realtime Updates',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                }}
                className="flex items-center gap-3 bg-white border border-red-100 rounded-2xl px-5 py-4 shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                  <item.icon
                    className="text-red-500"
                    size={22}
                  />
                </div>

                <span className="font-semibold text-gray-700">
                  {item.title}
                </span>
              </motion.div>
            ))}
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-5">
            {[Code2, User, Mail].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{
                  scale: 1.15,
                  rotate: 8,
                  y: -6,
                }}
                className="group w-16 h-16 rounded-2xl bg-white border border-red-100 shadow-lg flex items-center justify-center"
              >
                <Icon
                  size={28}
                  className="text-red-500 group-hover:scale-110 transition"
                />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* ================= RIGHT SIDE ================= */}
        <motion.div
          initial={{
            x: 80,
            opacity: 0,
          }}
          animate={{
            x: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1,
          }}
          className="relative flex justify-center"
        >
          {/* MAIN CARD */}
          <motion.div
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            className="relative bg-white rounded-[40px] shadow-[0_30px_80px_rgba(239,68,68,0.2)] overflow-hidden border border-red-100 p-5"
          >
            {/* IMAGE SECTION */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="relative overflow-hidden rounded-[35px]"
            >
              {/* IMAGE */}
              <motion.img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                alt="ECMS"
                whileHover={{
                  scale: 1.08,
                }}
                transition={{
                  duration: 0.6,
                }}
                className="w-full h-[520px] object-cover rounded-[35px]"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* TOP BADGE */}
              <motion.div
                animate={{
                  x: [0, 8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute top-5 right-5 bg-red-500 text-white px-5 py-2 rounded-full font-bold shadow-xl"
              >
                AI Powered ⚡
              </motion.div>

              {/* BOTTOM CONTENT */}
              <div className="absolute bottom-6 left-6">
                <motion.h2
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="text-5xl font-black text-white mb-2"
                >
                  ECMS
                </motion.h2>

                <p className="text-red-200 text-lg font-semibold">
                  Smart Complaint • Smart Future
                </p>
              </div>
            </motion.div>

            {/* FEATURE STATS */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                {
                  value: '24/7',
                  label: 'Tracking',
                },
                {
                  value: 'AI',
                  label: 'Voice Bot',
                },
                {
                  value: '100%',
                  label: 'Secure',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -6,
                    scale: 1.05,
                  }}
                  className="bg-red-50 rounded-2xl p-5 text-center border border-red-100"
                >
                  <h3 className="text-3xl font-black text-red-500 mb-2">
                    {item.value}
                  </h3>

                  <p className="text-gray-600 text-sm font-medium">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* FLOATING MINI CARDS */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -left-10 top-20 bg-white rounded-2xl shadow-2xl border border-red-100 px-5 py-4"
            >
              <div className="flex items-center gap-3">
                <Mic className="text-red-500" />

                <div>
                  <h4 className="font-bold text-gray-800">
                    Voice AI
                  </h4>

                  <p className="text-sm text-gray-500">
                    Smart Assistant
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute -right-10 bottom-24 bg-white rounded-2xl shadow-2xl border border-red-100 px-5 py-4"
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="text-red-500" />

                <div>
                  <h4 className="font-bold text-gray-800">
                    Analytics
                  </h4>

                  <p className="text-sm text-gray-500">
                    Admin Dashboard
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;