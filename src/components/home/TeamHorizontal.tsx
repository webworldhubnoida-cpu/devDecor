import { motion } from 'motion/react';
import { User, Linkedin, Twitter } from 'lucide-react';

const team = [
  { name: 'Devendra Singh', role: 'Managing Director & Founder', icon: User },
  { name: 'Rahul Choudhary', role: 'Chief Technical Engineer', icon: User },
  { name: 'Sameer Khan', role: 'Operations Head', icon: User },
  { name: 'Ankita Singh', role: 'Lead Interior Designer', icon: User }
];

export function TeamHorizontal() {
  return (
    <section className="py-16 md:py-32 bg-background-muted overflow-hidden" id="team-horizontal">
      <div className="container-custom mb-12 md:mb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="max-w-2xl text-left">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block"
            >
              The Crafting Hands
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black text-white"
            >
              Our Expert <span className="text-accent">Leadership</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/40 max-w-sm text-sm"
          >
            A dedicated team of professionals committed to transforming architectural visions into reality with Aligarh's finest materials.
          </motion.p>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <motion.div 
          className="flex gap-10 px-4"
          animate={{
            x: [0, -1680], // (380px width + 40px gap) * 4 team members
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {[...team, ...team, ...team].map((member, index) => (
            <motion.div
              key={index}
              className="min-w-[280px] md:min-w-[380px] relative group shrink-0"
            >
              <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 md:p-10 h-full transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-primary/10 group-hover:to-transparent group-hover:border-primary/20">
                <div className="relative mb-10 inline-block">
                  <div className="w-24 h-24 bg-primary/20 rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-6 transition-transform">
                    <member.icon className="w-12 h-12 text-primary" />
                  </div>
                  <div className="absolute -inset-1 bg-primary/20 blur-xl opacity-0 group-hover:opacity-60 transition-opacity" />
                </div>
                
                <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{member.name}</h4>
                <p className="text-accent text-xs font-bold uppercase tracking-widest mb-10">{member.role}</p>
                
                <div className="flex space-x-3">
                   <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary text-white/40 hover:text-white transition-all transform hover:-translate-y-1">
                      <Linkedin className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary text-white/40 hover:text-white transition-all transform hover:-translate-y-1">
                      <Twitter className="w-5 h-5" />
                   </a>
                </div>

                {/* Decorative Number */}
                <div className="absolute top-10 right-10 text-6xl font-black text-white/5 select-none transition-colors group-hover:text-primary/10">
                  0{(index % team.length) + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
