import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Cpu, ChevronDown, ArrowRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-brand-light">
      <div className="absolute top-0 right-0 w-full h-full bg-brand-blue/5 skew-x-12 transform origin-top-right"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <span className="text-brand-blue font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Direct Connection</span>
            <h2 className="text-4xl md:text-7xl font-display font-black mb-8 leading-[0.9] text-brand-dark uppercase tracking-tighter">
              Ready to <br />
              <span className="text-brand-blue italic font-normal">Connect?</span>
            </h2>
            <p className="text-brand-dark/60 text-[12px] font-black uppercase tracking-[0.2em] mb-12 max-w-md leading-relaxed">
              Partner with our specialist team for a comprehensive technology audit and bespoke solutions design.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 p-6 bg-white border border-brand-blue/10 rounded-sm">
                <div className="w-12 h-12 bg-brand-blue flex items-center justify-center text-white">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-brand-dark/40 font-black uppercase tracking-[0.3em] mb-1">Call Terminal</div>
                  <div className="text-brand-dark font-black uppercase tracking-widest">+971 4 123 4567</div>
                </div>
              </div>
              <div className="flex items-center gap-6 p-6 bg-white border border-brand-blue/10 rounded-sm">
                <div className="w-12 h-12 bg-brand-blue flex items-center justify-center text-white">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-brand-dark/40 font-black uppercase tracking-[0.3em] mb-1">Mail Endpoint</div>
                  <div className="text-brand-dark font-black uppercase tracking-widest">solutions@millennex.com</div>
                </div>
              </div>
              <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 p-6 bg-green-50/50 border border-green-200 rounded-sm hover:bg-green-100 transition-all group">
                <div className="w-12 h-12 bg-green-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(34,197,94,0.4)] group-hover:scale-110 transition-transform">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-green-700 font-black uppercase tracking-[0.3em] mb-1">Instant Support</div>
                  <div className="text-green-800 font-black uppercase tracking-widest">Chat on WhatsApp</div>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="bg-white p-10 md:p-16 rounded-sm border border-brand-blue/10 shadow-[0_40px_100px_rgba(37,99,235,0.08)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-blue"></div>
              
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="block text-[12px] font-black uppercase tracking-widest text-brand-dark">Full Identity</label>
                    <input 
                      type="text" 
                      className="w-full bg-white border-b-2 border-slate-200 px-0 py-3 text-brand-dark focus:outline-none focus:border-brand-blue transition-all placeholder:text-slate-300 font-black text-sm uppercase tracking-widest"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-[12px] font-black uppercase tracking-widest text-brand-dark">Email Endpoint</label>
                    <input 
                      type="email" 
                      className="w-full bg-white border-b-2 border-slate-200 px-0 py-3 text-brand-dark focus:outline-none focus:border-brand-blue transition-all placeholder:text-slate-300 font-black text-sm uppercase tracking-widest"
                      placeholder="e.g. john@company.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="block text-[12px] font-black uppercase tracking-widest text-brand-dark">Service Focus</label>
                  <div className="relative">
                    <select className="w-full bg-white border-b-2 border-slate-200 px-0 py-3 text-brand-dark focus:outline-none focus:border-brand-blue transition-all appearance-none cursor-pointer font-black text-sm uppercase tracking-widest">
                      <option>HSIA Solutions</option>
                      <option>Wi-Fi Infrastructure</option>
                      <option>Structured Cabling</option>
                      <option>IPTV Systems</option>
                      <option>ELV Solutions</option>
                      <option>Smart Surveillance</option>
                      <option>Networking Solutions</option>
                      <option>Hospitality Tech</option>
                    </select>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-brand-blue">
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-[12px] font-black uppercase tracking-widest text-brand-dark">Project Requirements</label>
                  <textarea 
                    rows="4" 
                    className="w-full bg-white border-b-2 border-slate-200 px-0 py-3 text-brand-dark focus:outline-none focus:border-brand-blue transition-all placeholder:text-slate-300 resize-none font-black text-sm uppercase tracking-widest"
                    placeholder="Describe your architectural needs..."
                  ></textarea>
                </div>

                <button type="submit" className="group w-full bg-brand-blue hover:bg-brand-purple text-white py-6 rounded-sm font-black uppercase tracking-[0.4em] text-[12px] shadow-2xl shadow-brand-blue/30 transition-all flex items-center justify-center gap-4 active:scale-95">
                  Initiate Analysis 
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </form>
              
              <div className="mt-10 pt-10 border-t border-slate-100 flex items-center justify-between opacity-50">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest">Systems Online</span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Response: &lt; 24h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
