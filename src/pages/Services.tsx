import { motion } from 'motion/react';
import { services } from '@/src/constants/services';
import { ServiceCard } from '@/src/components/shared/ServiceCard';
import { useQuote } from '@/src/context/QuoteContext';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  const { openQuote } = useQuote();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background-dark min-h-screen"
    >
      <section className="relative py-32 overflow-hidden flex items-center bg-background-muted">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" 
             className="w-full h-full object-cover opacity-20"
             alt="Services Background"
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
            What We Offer
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-8"
          >
            Our Professional <span className="text-primary">Services</span>.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            From concept to creation, we offer a full spectrum of fabrication and interior solutions designed to elevate your living and working environments.
          </motion.p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Why Choose Section (Condensed) */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-20 bg-white/5 border-y border-white/5 overflow-hidden"
      >
        <div className="container-custom flex flex-col lg:flex-row items-center justify-between gap-12">
           <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Dedicated to Precision</h2>
              <p className="text-white/50">Each of our services is backed by a team of specialists dedicated to providing the highest level of craftsmanship and reliable execution.</p>
           </div>
           <div className="grid grid-cols-2 gap-8 text-center">
              <div>
                 <span className="block text-3xl font-black text-primary">100%</span>
                 <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Satisfaction</span>
              </div>
              <div>
                 <span className="block text-3xl font-black text-primary">15+</span>
                 <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Experts</span>
              </div>
           </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary p-12 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />
            
            <div className="text-center md:text-left relative z-10">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">Need a Custom Quote?</h3>
              <p className="text-white/80 text-lg">Discuss your project requirements with our experts today.</p>
            </div>
            <button 
              onClick={openQuote}
              className="bg-white text-primary hover:bg-background-dark hover:text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center gap-3 transition-all relative z-10 hover:-translate-y-1 shadow-xl active:scale-95"
            >
              Get Free Consultation
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
