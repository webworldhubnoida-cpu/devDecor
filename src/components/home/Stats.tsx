import { motion } from 'motion/react';
import { Building2, Users, Trophy, Target } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: '500+', icon: Building2, color: 'text-blue-500' },
  { label: 'Happy Clients', value: '450+', icon: Users, color: 'text-green-500' },
  { label: 'Years Experience', value: '15+', icon: Trophy, color: 'text-yellow-500' },
  { label: 'Locations Served', value: '20+', icon: Target, color: 'text-red-500' },
];

export function Stats() {
  return (
    <section className="bg-background-dark py-12 md:py-20 relative overflow-hidden" id="stats">
      <div className="absolute inset-0 z-0">
         <img 
           src="https://th.bing.com/th/id/OIP.afU-zEKB5kag_kGoZWEQFAHaE8?w=290&h=193&c=7&r=0&o=7&dpr=1.8&pid=1.7&rm=3" 
           className="w-full h-full object-cover opacity-10"
           alt="Stats Background"
           referrerPolicy="no-referrer"
         />
      </div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors border border-white/5 group-hover:border-primary/20">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</h3>
              <p className="text-white/50 text-sm font-medium tracking-widest uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
