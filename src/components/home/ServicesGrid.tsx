import { motion } from 'motion/react';
import { services } from '@/src/constants/services';
import { ServiceCard } from '@/src/components/shared/ServiceCard';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function ServicesGrid() {
  return (
    <section className="py-16 md:py-24 bg-background-dark" id="home-services">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Comprehensive <span className="text-primary">Interior & Exterior</span> Services.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              to="/services" 
              className="group flex items-center text-white/60 hover:text-white transition-colors font-bold uppercase tracking-widest text-sm"
            >
              Explore All Services
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform text-accent" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
