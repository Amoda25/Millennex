import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding bg-brand-light overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-brand-blue/5 -skew-y-12 transform origin-top-left"></div>
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-sm overflow-hidden shadow-2xl border border-brand-blue/20"
            >
              <img 
                src="/assets/about-bg.png" 
                alt="Digital Technology" 
                className="w-full aspect-video object-cover brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 to-transparent"></div>
            </motion.div>
            
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -right-6 bg-brand-blue p-8 rounded-sm shadow-2xl z-20 hidden md:block border border-brand-blue">
              <div className="text-4xl font-black text-white mb-1 tracking-tighter">20+</div>
              <div className="text-[10px] text-white/60 font-black uppercase tracking-[0.3em]">Precision Years</div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <span className="text-brand-blue font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Technical Leadership</span>
            <h2 className="text-4xl md:text-7xl font-display font-black mb-10 leading-[0.9] text-brand-dark uppercase tracking-tighter">
              Defining the <br />
              <span className="text-gradient italic font-normal">Digital Edge</span>
            </h2>
            
            <div className="space-y-8 text-brand-dark/80 text-sm leading-relaxed font-black uppercase tracking-tight">
              <p>
                Millennex delivers high-precision technical architectures that serve as the crystalline foundation for global hospitality and enterprise brands.
              </p>
              <p>
                Our commitment to technical excellence ensures that every node, every cable, and every pixel is engineered for maximum performance.
              </p>
            </div>

            <div className="mt-14 flex gap-16">
              <div className="relative">
                <div className="text-5xl font-display font-black text-brand-dark mb-2 tracking-tighter">500k<span className="text-brand-blue">+</span></div>
                <div className="text-[10px] text-brand-dark/40 uppercase tracking-[0.4em] font-black">Nodes Configured</div>
              </div>
              <div className="relative">
                <div className="text-5xl font-display font-black text-brand-dark mb-2 tracking-tighter">100<span className="text-brand-blue">%</span></div>
                <div className="text-[10px] text-brand-dark/40 uppercase tracking-[0.4em] font-black">Architecture Integrity</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
