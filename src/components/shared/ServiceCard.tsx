import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceDetail } from '@/src/constants/services';

interface ServiceCardProps {
  service: ServiceDetail;
  index: number;
  key?: string | number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-background-dark border border-white/5 rounded-3xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-[0_20px_50px_rgba(30,111,185,0.15)] h-full flex flex-col"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-60" />
        <div className="absolute top-4 right-4 w-12 h-12 bg-primary/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-white">
          <service.icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="p-8 flex-grow flex flex-col">
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-8 flex-grow">{service.shortDesc}</p>
        
        <Link 
          to={`/services/${service.slug}`} 
          className="flex items-center text-accent text-sm font-bold uppercase tracking-wider group/link hover:text-white transition-colors"
        >
          View Details
          <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
