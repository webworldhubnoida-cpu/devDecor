import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function WhoWeAre() {
  return (
    <section className="py-16 md:py-24 bg-background-muted" id="who-we-are">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="pt-12"
              >
                <img 
                  src="https://tse4.mm.bing.net/th/id/OIP.fwlAXislyZwNkFjm4t3LjwHaEa?w=736&h=438&rs=1&pid=ImgDetMain&o=7&rm=3" 
                  alt="Fabrication Workshop" 
                  className="rounded-2xl w-full h-[200px] md:h-[300px] object-cover shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <img 
                  src="https://tse4.mm.bing.net/th/id/OIP.Bfqo_6HXfDvKpCMDU_23sgHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3" 
                  alt="Modern Construction" 
                  className="rounded-2xl w-full h-[250px] md:h-[350px] object-cover shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            <div className="absolute -bottom-6 -right-6 md:right-12 bg-primary p-8 rounded-2xl shadow-2xl hidden md:block">
              <span className="block text-4xl font-black text-white leading-none">15+</span>
              <span className="block text-white/80 text-sm font-bold uppercase tracking-wider mt-2">Years of Legacy</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Proven Excellence</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Crafting Superior <span className="text-primary">Aluminium</span> Solutions for Decades.
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Based in Aligarh, {COMPANY_INFO.name} is a name synonymous with quality and trust. We specialize in providing comprehensive interior and exterior solutions that combine aesthetic brilliance with structural integrity.
            </p>
            
            <motion.ul 
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-4 mb-10"
            >
              {[
                'Expert Craftsmanship & Precision Engineering',
                'High-Quality Architectural Grade Materials',
                'Customized Solutions for Every Client',
                'Timely Delivery & Professional Installation'
              ].map((item) => (
                <motion.li 
                  key={item} 
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 }
                  }}
                  className="flex items-center text-white/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent mr-3" />
                  <span className="font-medium text-base">{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            <div className="flex items-center space-x-6">
              <Link 
                to="/about" 
                className="bg-primary hover:bg-accent text-white px-8 py-4 rounded-xl font-bold flex items-center transition-all group"
              >
                Read More
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
              <div className="hidden sm:block">
                <p className="text-xs text-white/40 uppercase font-bold tracking-widest mb-1">{COMPANY_INFO.founders[0].role} & CEO</p>
                <p className="text-white font-bold">{COMPANY_INFO.founders[0].name}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
