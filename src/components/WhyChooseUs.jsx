import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    { title: 'Technical Precision', desc: 'Engineering exact technical architectures for critical systems.' },
    { title: 'Global Delivery', desc: 'Proven track record of international project excellence.' },
    { title: 'Angular Design', desc: 'Modular infrastructures designed for rapid scalability.' },
    { title: 'Robust Support', desc: 'Dedicated engineering monitoring for 100% operational uptime.' },
  ];

  return (
    <section id="why-choose-us" className="section-padding bg-brand-blue relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-electric/5 skew-x-12 transform origin-bottom-right opacity-30 blur-3xl"></div>
      
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
        <div className="lg:w-1/2">
          <h2 className="text-4xl md:text-7xl font-display font-black mb-8 text-white uppercase tracking-tighter leading-none">
            Engineered for <br /> <span className="text-brand-electric italic font-normal">Performance</span>
          </h2>
          <p className="text-white/60 mb-12 text-[12px] font-black uppercase tracking-[0.2em] leading-relaxed max-w-lg">
            We don't just provide equipment; we engineer outcomes. Our approach combines technical precision with a deep understanding of operational excellence.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex gap-4 group">
                <div className="text-brand-cyan shrink-0 group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-black text-white mb-2 text-sm uppercase tracking-tighter">{reason.title}</h4>
                  <p className="text-white/40 text-[11px] font-black uppercase tracking-tight leading-relaxed">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="aspect-square rounded-none overflow-hidden bg-brand-dark p-4 border border-white/5 shadow-2xl group relative">
            <div className="w-full h-full rounded-none bg-brand-dark flex items-center justify-center relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=2000" 
                alt="Datacenter Tech" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-brand-blue/40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-12 bg-brand-electric rounded-none shadow-[0_0_50px_rgba(139,92,246,0.3)] relative overflow-hidden group-hover:scale-105 transition-transform">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-black/40 to-transparent"></div>
                  <div className="relative">
                    <div className="text-7xl font-black text-white mb-2 tracking-tighter">99.9%</div>
                    <div className="text-white/60 font-black uppercase tracking-[0.4em] text-[10px]">Uptime Integrity</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Floating elements */}
          <div className="absolute -top-6 -right-6 bg-brand-dark/80 p-8 rounded-none shadow-2xl border border-brand-cyan/20 hidden md:block backdrop-blur-md">
            <div className="text-3xl font-black text-brand-cyan tracking-tighter">150+</div>
            <div className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-black">Global Projects</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
