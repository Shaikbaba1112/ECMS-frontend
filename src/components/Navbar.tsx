import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Products', href: '#projects' },
    { name: 'Tech', href: '#skills' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 w-full z-50 
      bg-slate-950/80 backdrop-blur-xl 
      border-b border-cyan-500/20
      shadow-[0_8px_32px_rgba(0,255,255,0.12)]"
    >
      {/* Animated Glow Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 left-1/4 w-40 h-40 bg-cyan-500/20 blur-3xl animate-pulse"></div>
        <div className="absolute -top-10 right-1/4 w-40 h-40 bg-blue-500/20 blur-3xl animate-pulse"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="relative text-3xl font-extrabold tracking-wider"
          >
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              ECMS
            </span>

            {/* Glow Effect */}
            <span className="absolute inset-0 blur-xl opacity-40 bg-gradient-to-r from-cyan-400 to-blue-500"></span>
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-3">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  y: -4,
                  scale: 1.05,
                }}
                className="relative px-5 py-2 rounded-full text-gray-300 font-medium overflow-hidden group transition-all duration-300"
              >
                {/* Hover Background */}
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"></span>

                {/* Border Glow */}
                <span className="absolute inset-0 rounded-full border border-cyan-400/0 group-hover:border-cyan-400/40 transition-all duration-300"></span>

                {/* Text */}
                <span className="relative z-10 group-hover:text-cyan-300 transition-colors duration-300">
                  {link.name}
                </span>

                {/* Animated Underline */}
                <span className="absolute bottom-1 left-1/2 w-0 h-[2px] bg-cyan-400 group-hover:w-3/4 group-hover:left-[12%] transition-all duration-300"></span>
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ rotate: 5 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative p-3 rounded-xl 
            bg-slate-900/60 border border-cyan-500/20
            text-cyan-300 shadow-lg shadow-cyan-500/10"
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="md:hidden mt-2 mb-4 p-5 rounded-3xl
            bg-slate-900/80 backdrop-blur-2xl
            border border-cyan-500/20
            shadow-2xl shadow-cyan-500/10"
          >
            <div className="space-y-3">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ x: 10, scale: 1.03 }}
                  className="group flex items-center justify-between
                  px-4 py-3 rounded-2xl
                  bg-slate-800/40 hover:bg-gradient-to-r
                  hover:from-cyan-500/20 hover:to-blue-500/20
                  border border-transparent hover:border-cyan-400/30
                  transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-gray-300 group-hover:text-cyan-300 font-medium transition-colors">
                    {link.name}
                  </span>

                  <span className="w-2 h-2 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-all"></span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;