import { motion } from 'motion/react';
import { FAQSection } from '@/src/components/home/FAQSection';

export default function FAQ() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-background-dark min-h-screen pt-32"
    >
      <div className="container-custom py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8">Help <span className="text-primary">Center</span>.</h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">Get answers to the most common questions about our materials, installation, and project management.</p>
      </div>
      
      <FAQSection />

      <section className="section-padding container-custom text-center">
         <div className="bg-white/5 border border-white/5 p-16 rounded-[3rem]">
            <h2 className="text-3xl font-black text-white mb-6">Didn't find what you are looking for?</h2>
            <p className="text-white/50 mb-10">Our customer support team is available 24/7 to help you with any custom requests or doubts.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
               <a href="tel:+919411XXXXXX" className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-accent transition-all">Support Call</a>
               <a href="mailto:info@devdecoraligarh.com" className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border border-white/10">Email Inquiry</a>
            </div>
         </div>
      </section>
    </motion.div>
  );
}
