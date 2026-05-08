import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Cable, Tv, Shield, Network, Hotel, MonitorCheck, Radio } from 'lucide-react';

const services = [
  {
    title: 'HSIA Solutions',
    desc: 'High-Speed Internet Access tailored for high-density hospitality environments.',
    icon: <Radio size={32} />,
  },
  {
    title: 'Wi-Fi Infrastructure',
    desc: 'Carrier-grade wireless networks with seamless roaming and security.',
    icon: <Wifi size={32} />,
  },
  {
    title: 'Structured Cabling',
    desc: 'Future-proof fiber and copper cabling for robust data backbones.',
    icon: <Cable size={32} />,
  },
  {
    title: 'IPTV Systems',
    desc: 'Interactive guest engagement platforms and premium content delivery.',
    icon: <Tv size={32} />,
  },
  {
    title: 'ELV Solutions',
    desc: 'Integrated extra-low voltage systems for smart building management.',
    icon: <MonitorCheck size={32} />,
  },
  {
    title: 'Smart Surveillance',
    desc: 'AI-powered IP security and surveillance for enterprise safety.',
    icon: <Shield size={32} />,
  },
  {
    title: 'Networking Solutions',
    desc: 'Enterprise routing, switching, and firewall management.',
    icon: <Network size={32} />,
  },
  {
    title: 'Hospitality Tech',
    desc: 'Specialized technology stacks designed for modern hotels and resorts.',
    icon: <Hotel size={32} />,
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding relative bg-brand-light">
      <div className="absolute inset-0 bg-brand-blue/5 skew-y-3 transform origin-top-left"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-7xl font-display font-black mb-6 uppercase tracking-tighter text-brand-dark">Crystalline <span className="text-brand-blue">Solutions</span></h2>
          <div className="w-24 h-1 bg-brand-blue mx-auto rounded-none"></div>
          <p className="mt-8 text-brand-dark/50 max-w-2xl mx-auto text-[12px] font-black uppercase tracking-[0.2em] leading-relaxed">
            Delivering high-precision technical architectures for the world's most demanding enterprise environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-sm group relative overflow-hidden bg-white border-brand-blue/10 hover:border-brand-blue/40"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rotate-45 translate-x-16 -translate-y-16 group-hover:bg-brand-blue/10 transition-all duration-500"></div>
              
              <div className="w-14 h-14 rounded-sm bg-brand-blue flex items-center justify-center text-white mb-8 border border-brand-blue shadow-lg group-hover:rotate-90 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-black mb-4 tracking-tighter group-hover:text-brand-blue transition-colors text-brand-dark uppercase">{service.title}</h3>
              <p className="text-brand-dark/40 text-[11px] leading-relaxed font-black uppercase tracking-tight">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
