import { motion } from 'motion/react';
import { ShieldCheck, Zap, Scissors, Headphones, ArrowRight } from 'lucide-react';
import { useQuote } from '@/src/context/QuoteContext';

const reasons = [
  {
    title: 'Certified Quality',
    desc: 'We use high-grade aluminium and materials from trusted brands like Jindal, Hindalco, and more.',
    icon: ShieldCheck,
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    title: 'Precision Cut',
    desc: 'Advanced machinery and skilled labor ensure every cut and joint is mathematically perfect.',
    icon: Scissors,
    color: 'bg-accent/10 text-accent'
  },
  {
    title: 'Fast Turnaround',
    desc: 'Our optimized process allows us to complete projects 30% faster than industry standards.',
    icon: Zap,
    color: 'bg-yellow-500/10 text-yellow-500'
  },
  {
    title: 'Post-Sale Support',
    desc: 'We don\'t just install; we maintain. Our dedicated support team is always a call away.',
    icon: Headphones,
    color: 'bg-green-500/10 text-green-500'
  }
];

export function WhyChooseUs() {
  const { openQuote } = useQuote();

  return (
    <section className="section-padding bg-background-muted" id="why-choose-us">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Dev Decor Edge</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Why Clients Trust Us</h2>
          <p className="text-white/60">We don’t just build structures; we build trust through transparency, quality, and an unwavering commitment to excellence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 transition-colors group"
            >
              <div className={`w-14 h-14 ${reason.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary p-12 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />
          
          <div className="text-center md:text-left relative z-10">
            <h3 className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">Ready to Start Your Project?</h3>
            <p className="text-white/80 text-lg">Claim your free technical consultation and estimation today.</p>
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
  );
}
