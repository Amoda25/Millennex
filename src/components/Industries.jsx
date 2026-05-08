import React from 'react';

const industries = [
  {
    name: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    desc: 'Luxury hotels and resorts seeking seamless guest experiences.'
  },
  {
    name: 'Enterprise',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    desc: 'Modern workspaces requiring robust networking and security.'
  },
  {
    name: 'Real Estate',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    desc: 'Smart residential complexes with integrated ELV systems.'
  },
];

const Industries = () => {
  return (
    <section id="industries" className="section-padding bg-white relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-24">
          <span className="text-brand-blue font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Industry Verticals</span>
          <h2 className="text-4xl md:text-7xl font-display font-black mb-4 text-brand-dark uppercase tracking-tighter">Sectors We <span className="text-gradient italic font-normal uppercase">Scale</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-brand-blue to-transparent mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {industries.map((item) => (
            <div key={item.name} className="group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer">
              <img 
                src={item.image} 
                alt={item.name} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/40 to-transparent opacity-80"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-bold mb-2">{item.name}</h3>
                <p className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
