import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Zap,
} from 'lucide-react';

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative overflow-hidden min-h-screen bg-[#050816] flex items-center justify-center"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 overflow-hidden">
        {/* DARK PREMIUM GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#0b1120] to-[#020617]" />

        {/* CYBER GRID */}
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d4_1px,transparent_1px),linear-gradient(to_bottom,#06b6d4_1px,transparent_1px)] bg-[size:70px_70px]" />
        </div>

        {/* MAIN AURORA GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 120, 0],
            y: [0, -80, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-44 -left-40 w-[700px] h-[700px] bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/20 rounded-full blur-[160px]"
        />

        {/* SECOND GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -100, 0],
            y: [0, 70, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-[-250px] right-[-180px] w-[750px] h-[750px] bg-gradient-to-r from-fuchsia-500/20 via-cyan-500/20 to-sky-500/20 rounded-full blur-[170px]"
        />

        {/* CENTER ENERGY CORE */}
        <motion.div
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-cyan-400/20 rounded-full blur-[120px]"
        />

        {/* LIGHT BEAMS */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/2 left-1/2 w-[1000px] h-[1000px] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-cyan-500/0 via-cyan-400/40 to-cyan-500/0" />

          <div className="absolute left-0 top-1/2 w-full h-[2px] bg-gradient-to-r from-cyan-500/0 via-cyan-400/40 to-cyan-500/0" />
        </motion.div>

        {/* FLOATING PARTICLES */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -50, 0],
              x: [0, 25, 0],
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
            }}
            className="absolute rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]"
            style={{
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* FLOATING GLASS ICON CARD 1 */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 12, -12, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute top-28 right-32"
        >
          <div className="w-24 h-24 rounded-[28px] bg-white/10 backdrop-blur-2xl border border-cyan-400/20 shadow-[0_0_40px_rgba(34,211,238,0.25)] flex items-center justify-center">
            <Zap className="text-cyan-300" size={38} />
          </div>
        </motion.div>

        {/* FLOATING GLASS ICON CARD 2 */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
          }}
          className="absolute bottom-32 left-24"
        >
          <div className="w-20 h-20 rounded-[24px] bg-white/10 backdrop-blur-2xl border border-fuchsia-400/20 shadow-[0_0_40px_rgba(217,70,239,0.25)] flex items-center justify-center">
            <ShieldCheck className="text-fuchsia-300" size={32} />
          </div>
        </motion.div>

        {/* CYBER RINGS */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/2 left-1/2 w-[900px] h-[900px] border border-cyan-400/10 rounded-full -translate-x-1/2 -translate-y-1/2"
        />

        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/2 left-1/2 w-[700px] h-[700px] border border-fuchsia-400/10 rounded-full -translate-x-1/2 -translate-y-1/2"
        />

        {/* NOISE OVERLAY */}
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-black text-white mb-6"
        >
          ECMS
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-cyan-300 text-xl md:text-2xl max-w-3xl mx-auto"
        >
          Electricity Complaint Management System with AI.
        </motion.p>
      </div>
    </motion.section>
  );
};

export default Hero;