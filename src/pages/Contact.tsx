import { motion } from 'motion/react';
import { ContactSection } from '@/src/components/home/ContactSection';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';
import { MapSection } from '@/src/components/shared/MapSection';

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-background-dark min-h-screen pt-32"
    >
      <div className="container-custom py-20 text-center">
          <span className="text-accent font-bold uppercase tracking-[0.4em] text-sm mb-6 block">Get Started</span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8">Contact Our <span className="text-primary">Team</span>.</h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">We are ready to listen to your requirements and provide a detailed quotation for your project.</p>
      </div>

      <div className="container-custom mb-32">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Office Address', detail: COMPANY_INFO.contact.addresses[0].text, icon: MapPin },
              { title: 'Contact Support', detail: COMPANY_INFO.contact.phones[0].number, icon: Phone },
              { title: 'Email Address', detail: COMPANY_INFO.contact.emails[0].address, icon: Mail },
              { title: 'Business Hours', detail: 'Mon - Sat: 9am - 7pm', icon: Clock }
            ].map((contact, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/5 p-8 rounded-3xl group hover:border-primary/50 transition-all text-center"
              >
                 <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 border border-primary/20 group-hover:bg-primary transition-all">
                    <contact.icon className="w-6 h-6 text-primary group-hover:text-white" />
                 </div>
                 <h4 className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">{contact.title}</h4>
                 <p className="text-white font-bold text-sm leading-relaxed">{contact.detail}</p>
              </motion.div>
            ))}
         </div>
      </div>

      <ContactSection />

      <div className="mt-20">
        <MapSection />
      </div>
    </motion.div>
  );
}
