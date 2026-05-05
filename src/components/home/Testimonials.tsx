import { motion } from 'motion/react';
import { Star, Quote, User, ArrowRight } from 'lucide-react';
import { useQuote } from '@/src/context/QuoteContext';

const testimonials = [
  {
    name: 'Amit Sharma',
    role: 'Commercial Developer',
    text: 'Dev Decor provided an exceptional ACP elevation for our office building. The precision in their work is unmatched in Aligarh.',
    rating: 5
  },
  {
    name: 'Priyanka Verma',
    role: 'Homeowner',
    text: 'Loved their false ceiling designs! They transformed our living room into a modern space within just 5 days.',
    rating: 5
  },
  {
    name: 'Rajesh Gupta',
    role: 'Restaurant Owner',
    text: 'The aluminium partitions they installed for our restaurant are sturdy and look incredibly professional. Highly recommended!',
    rating: 4
  },
  {
    name: 'Vikram Singh',
    role: 'Architect',
    text: 'As an architect, I am very picky about finishing. Dev Decor delivers exactly what they promise in the technical drawings.',
    rating: 5
  }
];

export function Testimonials() {
  const { openQuote } = useQuote();

  return (
    <section className="section-padding bg-background-muted overflow-hidden" id="testimonials">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Client Feedback</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">What People Say</h2>
        </div>

      <div className="relative overflow-hidden mb-16">
        <motion.div 
          className="flex gap-8 px-4"
          animate={{
            x: [0, -1728], // (400px width + 32px gap) * 4 testimonials
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 35,
              ease: "linear",
            },
          }}
        >
          {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
            <motion.div
              key={index}
              className="min-w-[300px] md:min-w-[400px] bg-white/5 border border-white/5 p-8 rounded-3xl relative shrink-0"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-primary/10" />
              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-500 fill-current' : 'text-white/10'}`} 
                  />
                ))}
              </div>
              <p className="text-white/80 text-lg italic mb-8">"{testimonial.text}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                  <User className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-white/40 text-xs uppercase font-bold tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="text-center">
        <button 
          onClick={openQuote}
          className="btn-primary px-12 py-5 flex items-center gap-3 mx-auto group shadow-2xl shadow-primary/20"
        >
          Start Your Project Now
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      </div>
    </section>
  );
}
