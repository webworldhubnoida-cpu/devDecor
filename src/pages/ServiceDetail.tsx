import { motion } from 'motion/react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { services } from '@/src/constants/services';
import { ChevronRight, Phone, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useQuote } from '@/src/context/QuoteContext';

export default function ServiceDetail() {
  const { openQuote } = useQuote();
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="bg-background-dark min-h-screen"
    >
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 scale-105">
           <img 
             src={service.image} 
             className="w-full h-full object-cover opacity-40 blur-[2px]"
             alt={service.title}
             referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <Link to="/services" className="flex items-center text-accent hover:text-white transition-colors mb-6 font-bold uppercase tracking-widest text-xs group">
             <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
             Back to Services
          </Link>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-none"
          >
            {service.title}
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            {service.shortDesc}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left Column: Details */}
            <div className="lg:col-span-8 space-y-12">
              <div className="prose prose-invert prose-lg max-w-none">
                <h2 className="text-3xl font-black text-white mb-6">Service Overview</h2>
                <p className="text-white/60 leading-relaxed text-lg mb-8">
                  {service.longDesc}
                </p>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="rounded-3xl w-full h-[450px] object-cover shadow-2xl mb-12 border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bg-background-muted p-10 md:p-14 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
                <h3 className="text-3xl font-black text-white mb-8">Key Benefits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {service.benefits.map((benefit, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                    >
                      <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                      <span className="text-white font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <h3 className="text-3xl font-black text-white">Why Choose Our {service.title}?</h3>
                <p className="text-white/60 leading-relaxed">
                  We combine premium grade architectural materials with precision engineering to ensure your project stands the test of time. Our team is trained in the latest installation techniques, ensuring every joint is seamless and every surface is flawless.
                </p>
              </div>
            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              {/* Other Services */}
              <div className="bg-background-muted p-8 rounded-3xl border border-white/5">
                <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-sm">Other Services</h4>
                <div className="space-y-4">
                  {otherServices.map((s) => (
                    <Link 
                      key={s.id} 
                      to={`/services/${s.slug}`}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-primary transition-all group"
                    >
                      <span className="text-white group-hover:font-bold transition-all">{s.title}</span>
                      <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Call to Action Sidebar */}
              <div className="bg-primary p-10 rounded-3xl text-white relative overflow-hidden group">
                 <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <h4 className="text-2xl font-black mb-4 relative z-10">Need a Quote?</h4>
                 <p className="text-white/80 mb-8 relative z-10">Get expert consultation for your project within 24 hours.</p>
                 <div className="space-y-4 relative z-10">
                    <a href="tel:+919411XXXXXX" className="flex items-center justify-center p-4 bg-white text-primary rounded-xl font-bold hover:bg-accent hover:text-white transition-all shadow-lg">
                       <Phone className="w-5 h-5 mr-3" />
                       Call Now
                    </a>
                    <button 
                       onClick={openQuote}
                       className="flex items-center justify-center p-4 bg-primary-dark text-white rounded-xl font-bold hover:bg-background-dark transition-all border border-white/10 w-full"
                    >
                       Get Written Quote
                    </button>
                 </div>
              </div>

              {/* Project Gallery */}
              <div className="bg-background-muted p-8 rounded-3xl border border-white/5">
                <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-sm">Recent Projects</h4>
                <div className="grid grid-cols-2 gap-4">
                   {[1, 2, 3, 4].map((i) => (
                     <div key={i} className="aspect-square rounded-xl overflow-hidden bg-white/5">
                        <img 
                          src={`https://picsum.photos/seed/service-${service.id}-${i}/300/300`} 
                          alt="Project" 
                          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-primary/10 border-y border-white/5"
      >
        <div className="container-custom text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Let's Build Something Exceptional Together.</h2>
            <button 
              onClick={openQuote}
              className="inline-flex bg-primary hover:bg-accent text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl transition-all hover:scale-105"
            >
               Start Your Project
            </button>
        </div>
      </motion.section>
    </motion.div>
  );
}
