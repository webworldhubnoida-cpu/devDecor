import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background-dark min-h-screen"
    >
      <section className="relative py-40 overflow-hidden flex items-center bg-background-muted">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" 
             className="w-full h-full object-cover opacity-20"
             alt="About Hero"
             referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-transparent to-background-dark"></div>
        </div>
        
        <div className="container-custom relative z-10 text-center">
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-accent font-bold uppercase tracking-[0.4em] text-sm mb-6 block"
          >
            The Story of Us
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black text-white mb-8"
          >
            Legacy of <span className="text-primary">Excellence</span>.
          </motion.h1>
        </div>
      </section>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="section-padding"
      >
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
             <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=2070&auto=format&fit=crop" 
                  alt="Industrial Focus" 
                  className="rounded-[3rem] w-full aspect-square object-cover shadow-2xl skew-x-1"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-10 -left-10 bg-primary p-12 rounded-3xl shadow-2xl hidden md:block">
                   <p className="text-5xl font-black text-white">15</p>
                   <p className="text-white/60 font-bold uppercase tracking-widest text-xs">Years Active</p>
                </div>
             </div>
              <div>
                <h2 className="text-4xl font-extrabold text-white mb-8">Building Better Tomorrow with Aluminium.</h2>
                <p className="text-white/60 text-lg mb-8 leading-relaxed">
                  Founded in Aligarh, {COMPANY_INFO.name} started with a small team and a big dream: to become India's most trusted name in fabrication and interior solutions. Over the last 15 years, we have grown from a local workshop into a regional leader, completing over 500 projects for commercial and residential clients.
                </p>
                <p className="text-white/60 text-lg mb-12 leading-relaxed font-italic">
                  "Our goal is not just to provide a service, but to create lasting value through precision and artistry. We believe that every building has a story, and we are here to provide the finest chapters of its facade and interior."
                </p>
                <div className="flex flex-col space-y-4 py-8 border-y border-white/5">
                   <div className="flex flex-col">
                      <h4 className="text-white font-bold text-xl">{COMPANY_INFO.founders[0].name}</h4>
                      <p className="text-accent text-xs font-bold uppercase tracking-tighter">{COMPANY_INFO.founders[0].role}</p>
                   </div>
                   <div className="flex flex-col">
                      <h4 className="text-white font-bold text-xl">{COMPANY_INFO.founders[1].name}</h4>
                      <p className="text-accent text-xs font-bold uppercase tracking-tighter">{COMPANY_INFO.founders[1].role}</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { title: 'Our Mission', desc: 'To provide high-quality, sustainable, and modern fabrication solutions at competitive prices.', icon: Target },
               { title: 'Our Vision', desc: 'To become the national benchmark for excellence in architectural aluminium systems.', icon: Eye },
               { title: 'Our Values', desc: 'Integrity, innovation, and an unwavering commitment to project deadlines.', icon: ShieldCheck },
               { title: 'Our Purpose', desc: 'To transform mere structures into beautiful, functional, and luxury environments.', icon: Heart }
             ].map((item, i) => (
               <motion.div 
                 key={i}
                 whileHover={{ y: -10 }}
                 className="p-10 bg-white/5 border border-white/5 rounded-3xl text-center group transition-all"
               >
                 <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-primary/20 group-hover:bg-primary transition-all">
                    <item.icon className="w-8 h-8 text-primary group-hover:text-white" />
                 </div>
                 <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                 <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </motion.section>

      {/* Quote Banner */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 bg-gradient-to-r from-primary/20 to-accent/20 border-y border-white/10"
      >
         <div className="container-custom text-center">
            <h2 className="text-3xl md:text-5xl font-black italic text-white max-w-4xl mx-auto leading-tight">
              "Excellence is never an accident. It is always the result of high intention, sincere effort, and intelligent execution."
            </h2>
         </div>
      </motion.section>
    </motion.div>
  );
}
