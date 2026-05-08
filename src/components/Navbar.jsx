import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-choose-us' },
    { name: 'Industries', href: '#industries' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-dark/95 backdrop-blur-md py-3 shadow-2xl border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-blue/20 rotate-45 group-hover:rotate-90 transition-transform duration-700 blur-sm"></div>
            <div className="relative p-2.5 bg-brand-electric rounded-sm shadow-[0_0_20px_rgba(139,92,246,0.4)]">
              <Cpu className="text-white" size={26} />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-display font-black text-white tracking-tighter leading-none">
              MILLEN<span className="text-brand-electric">NEX</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cyan font-black mt-1">Digital Systems</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] font-black uppercase tracking-[0.3em] text-white/70 hover:text-brand-cyan transition-all relative group"
            >
              <span className="relative z-10">{link.name}</span>
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-brand-cyan shadow-[0_0_10px_rgba(56,189,248,0.5)] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a href="#contact" className="btn-primary py-2.5 px-8 text-[11px] uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            Analyze Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Premium Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-brand-dark/98 backdrop-blur-2xl flex flex-col items-center justify-center p-8"
          >
            <button 
              className="absolute top-8 right-8 text-white p-2 border border-white/10 rounded-full hover:bg-brand-electric transition-all" 
              onClick={() => setIsOpen(false)}
            >
              <X size={32} />
            </button>
            
            <div className="flex flex-col items-center gap-10 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  key={link.name}
                  href={link.href}
                  className="text-4xl font-display font-black text-white hover:text-brand-cyan transition-colors tracking-tighter"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                href="#contact" 
                className="btn-primary mt-8 px-12 py-5 text-lg" 
                onClick={() => setIsOpen(false)}
              >
                Initiate Terminal
              </motion.a>
            </div>

            <div className="absolute bottom-12 flex flex-col items-center gap-4 opacity-20">
              <Cpu size={40} className="text-brand-electric" />
              <span className="text-[10px] font-black uppercase tracking-[0.6em]">Millennex Protocol</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
