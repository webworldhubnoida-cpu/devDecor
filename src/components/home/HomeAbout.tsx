import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function HomeAbout() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const images = [
    {
      url: 'https://th.bing.com/th/id/OIP.HgBuJbRQ9qp3rCSRREpuoQHaIO?w=180&h=199&c=7&r=0&o=7&dpr=1.8&pid=1.7&rm=3',
      alt: 'Architectural Glazing',
      className: 'col-span-12 md:col-span-8 row-span-2 h-[300px] md:h-[500px]'
    },
    {
      url: 'https://th.bing.com/th/id/OIP.13ktiuxYUYBkFbFIjhcIAgHaFb?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
      alt: 'ACP Cladding Detail',
      className: 'col-span-6 md:col-span-4 h-[180px] md:h-[240px]'
    },
    {
      url: 'https://tse3.mm.bing.net/th/id/OIP.12iVutnfe-gGO8GAmUm-9wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      alt: 'Modern Building Facade',
      className: 'col-span-6 md:col-span-4 h-[180px] md:h-[240px]'
    }
  ];

  return (
    <section className="py-16 md:py-32 bg-background relative overflow-hidden" id="home-about">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-accent/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Grid */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid grid-cols-12 grid-rows-1 md:grid-rows-2 gap-4 relative"
          >
            {images.map((img, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`${img.className} rounded-3xl overflow-hidden group shadow-2xl relative`}
              >
                <img 
                  src={img.url} 
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </motion.div>
            ))}
            
            {/* Floating Stats Label */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl border border-primary/10 z-10 hidden md:block"
            >
              <div className="flex flex-col items-center">
                <span className="text-5xl font-black text-primary leading-none mb-1">15+</span>
                <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-400">Years of Mastery</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                Redefining the <span className="text-accent">Aligarh</span> Skyline
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Founded on the principles of precision and innovation, {COMPANY_INFO.name} has grown from a local workshop into a regional leader in architectural finishes. We don't just supply materials; we engineer possibilities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Unmatched Material Quality",
                "Certified Expert Installation",
                "Advanced ACP Technology",
                "Bespoke Glass Solutions"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 group">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-primary group-hover:text-white" />
                  </div>
                  <span className="text-white/80 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <Link to="/about" className="btn-primary flex items-center gap-3 px-8 py-5 group">
                Discover More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl leading-none">1,200+</span>
                <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest leading-loose">Successful Projects</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
