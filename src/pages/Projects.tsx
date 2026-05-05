import { motion } from 'motion/react';
import { ExternalLink, Tag } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

const projects = [
  { title: 'Aligarh Heights Extruded Facade', category: 'ACP Elevation', year: '2023', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Smart City Office Partitions', category: 'Aluminium Partitioning', year: '2024', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop' },
  { title: 'Luxury Villa Glazing System', category: 'Doors & Windows', year: '2022', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Modern Retail False Ceiling', category: 'False Ceiling', year: '2023', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
  { title: 'IT Hub Flooring Overhaul', category: 'Flooring', year: '2024', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Civic Center Glass Elevation', category: 'Architectural Glazing', year: '2021', image: 'https://images.unsplash.com/photo-1497366858526-0766cadbe8fa?q=80&w=2069&auto=format&fit=crop' }
];

export default function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-background-dark min-h-screen pt-32"
    >
      <div className="container-custom">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-accent font-bold uppercase tracking-[0.4em] text-sm mb-6 block">Our Legacy</span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8">Featured <span className="text-primary">Projects</span>.</h1>
          <p className="text-white/50 text-lg">Browse through our portfolio of successfully delivered high-end fabrication and interior design projects.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-[2.5rem] relative mb-6">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                   <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      <ExternalLink className="w-8 h-8" />
                   </div>
                </div>
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-white text-xs font-bold uppercase tracking-widest">
                  {project.year}
                </div>
              </div>
              <div className="flex items-start justify-between">
                 <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <div className="flex items-center text-white/40 text-sm font-medium">
                       <Tag className="w-4 h-4 mr-2" />
                       {project.category}
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <section className="bg-primary py-24 text-center">
         <div className="container-custom">
            <h2 className="text-4xl font-black text-white mb-8">Inspired by these works?</h2>
            <p className="text-white/80 mb-12 max-w-xl mx-auto">We can replicate similar high-end finishes for your project or create something entirely custom for you.</p>
            <a href={`tel:${COMPANY_INFO.contact.phones[0].number.replace(/\s+/g, '')}`} className="bg-white text-primary px-10 py-5 rounded-full font-black text-lg hover:scale-105 transition-all shadow-2xl">
               Consult Our Engineer
            </a>
         </div>
      </section>
    </motion.div>
  );
}
