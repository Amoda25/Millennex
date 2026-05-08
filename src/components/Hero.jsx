import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-brand-dark">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Geometric Data Grid */}
        <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'linear-gradient(rgba(37, 99, 235, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
        
        {/* Angular Crystalline Overlays */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[120%] bg-brand-blue/5 skew-x-12 transform-gpu"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[100%] bg-brand-cyan/5 -skew-x-12 transform-gpu"></div>
        
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070" 
            alt="Tech Background" 
            className="w-full h-full object-cover opacity-[0.2] mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 via-transparent to-brand-cyan/20"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(15,23,42,0.9)_100%)]"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-display font-black mb-10 leading-[0.9] text-white tracking-tighter"
        >
          Next-Generation <br /> 
          <span className="text-brand-electric uppercase italic font-normal text-glow">ELV & Hospitality</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed font-black uppercase tracking-tight"
        >
          Delivering robust ELV and hospitality infrastructure with crystalline technical precision and global scalability.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="#services" className="btn-primary px-8 py-4 text-lg">
            Explore Solutions <ArrowRight size={20} />
          </a>
          <a href="#contact" className="btn-secondary px-8 py-4 text-lg">
            Consult Our Experts
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 cursor-pointer hover:text-white transition-colors"
      >
        <a href="#services">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
