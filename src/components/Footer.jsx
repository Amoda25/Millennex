import React from 'react';
import { Cpu, Globe, Share2, Camera, Video, MessageCircle } from 'lucide-react';

const Footer = () => {
  const socials = [
    { Icon: Share2, href: '#' }, // Facebook replacement
    { Icon: Camera, href: '#' }, // Instagram replacement
    { Icon: Video, href: '#' },  // Youtube replacement
    { Icon: MessageCircle, href: '#' }, // Whatsapp
  ];

  return (
    <footer className="bg-brand-dark pt-12 pb-8 border-t border-brand-blue/30 relative z-10">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-blue shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-brand-blue rounded-sm shadow-lg">
                <Cpu className="text-white" size={20} />
              </div>
              <span className="text-xl font-display font-black text-white tracking-tighter">MILLENNEX</span>
            </div>
            <p className="text-white/40 text-[10px] leading-relaxed font-black uppercase tracking-widest max-w-xs">
              High-precision digital transformation for global enterprise and hospitality infrastructure.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href }, i) => (
                <a key={i} href={href} className="w-8 h-8 rounded-none bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-all text-white/20 hover:text-white border border-white/5 hover:rotate-12">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-[0.4em] text-[10px] mb-4">Systems</h4>
            <ul className="space-y-2.5 text-white/40 text-[10px] font-black uppercase tracking-widest">
              <li><a href="#" className="hover:text-brand-blue transition-colors">ELV Precision</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">IPTV Networks</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Digital Core</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-[0.4em] text-[10px] mb-4">Matrix</h4>
            <ul className="space-y-2.5 text-white/40 text-[10px] font-black uppercase tracking-widest">
              <li><a href="#" className="hover:text-brand-blue transition-colors">About Matrix</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Verticals</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-[0.4em] text-[10px] mb-4">Endpoints</h4>
            <div className="space-y-2.5 text-white/40 text-[10px] font-black uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-brand-blue" />
                <span>Dubai (DXB)</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-brand-blue" />
                <span>London (LHR)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:row justify-between items-center gap-4 text-white/10 text-[9px] uppercase tracking-[0.4em] font-black">
          <div>© 2024 Millennex Precision Systems.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-blue transition-colors">Protocol</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
