import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Star } from 'lucide-react';

const projects = [
  {
    title: 'Modern Corporate Hub',
    category: 'ACP Elevation',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'Luxury Villa Glazing',
    category: 'Aluminium Systems',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Industrial Workspace',
    category: 'Wall Panels',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Retail Showroom',
    category: 'Full Interior',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop'
  }
];

export function ProjectsHorizontal() {
  const extendedProjects = [...projects, ...projects, ...projects];

  return (
    <section className="py-16 md:py-24 bg-background-dark overflow-hidden" id="projects-horizontal">
      <div className="container-custom mb-10 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-widest text-[10px] mb-4 block"
          >
            Showcase
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-white leading-tight"
          >
            Featured <span className="text-accent underline decoration-primary/30 underline-offset-8">Projects</span>
          </motion.h2>
        </div>
        <Link to="/projects" className="group flex items-center gap-2 text-white/50 hover:text-primary transition-colors text-[10px] font-bold uppercase tracking-widest">
          View Portfolio
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary group-hover:text-white transition-all">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </Link>
      </div>

      <div className="relative">
        <motion.div 
          className="flex gap-6"
          animate={{
            x: [0, -1320], // (280px card + 24px gap) * 4 projects = 1216. Using refined widths.
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {extendedProjects.map((project, index) => (
            <div
              key={index}
              className="min-w-[240px] md:min-w-[300px] aspect-[4/5] group relative rounded-2xl overflow-hidden border border-white/5 shrink-0"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent opacity-90" />
              
              <div className="absolute top-4 right-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-2 py-1 flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <span className="text-white font-bold text-[10px]">{project.rating}</span>
                </div>
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-primary font-bold uppercase tracking-widest text-[8px] mb-2 block">{project.category}</span>
                <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-primary transition-colors leading-tight mb-4">{project.title}</h4>
                <Link 
                  to="/projects" 
                  className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors"
                >
                  Explore Details
                  <ArrowUpRight className="w-3 h-3 translate-y-px" />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
        
        {/* Subtle Side Overlays for focus */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background-dark to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}
