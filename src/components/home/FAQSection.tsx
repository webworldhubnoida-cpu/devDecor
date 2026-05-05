import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useQuote } from '@/src/context/QuoteContext';

const faqs = [
  {
    question: 'How long does an ACP elevation project typically take?',
    answer: 'A standard ACP elevation project for a medium-sized commercial building usually takes between 10 to 20 business days, depending on the complexity of the design and site conditions.'
  },
  {
    question: 'Do you provide on-site measurements and consultation?',
    answer: 'Yes, we provide professional on-site measurements and consultation for all projects in and around Aligarh to ensure perfect fit and accurate quotes.'
  },
  {
    question: 'What kind of warranty do you offer on aluminium doors?',
    answer: 'We provide a 5 to 10-year warranty on the aluminium structural integrity and a 1-year warranty on hardware components like handles and locks.'
  },
  {
    question: 'Can you work with my architect\'s existing design?',
    answer: 'Absolutely. We are experienced in collaborating with architects and designers to execute their technical drawings with maximum precision.'
  },
  {
    question: 'Are there maintenance-free flooring options available?',
    answer: 'While no flooring is 100% maintenance-free, our high-grade vinyl and epoxy flooring solutions are extremely low-maintenance and resistant to most stains and scratches.'
  }
];

export function FAQSection() {
  const { openQuote } = useQuote();
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-background-dark" id="faq-section">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Common Queries</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Frequently Asked <span className="text-primary">Questions</span>.
            </h2>
            <p className="text-white/50 text-lg mb-8">
              Everything you need to know about our fabrication services and process. Can't find the answer? Feel free to contact us.
            </p>
            <div className="bg-white/5 border border-white/5 p-8 rounded-3xl">
              <p className="text-white font-bold mb-4">Still have questions?</p>
              <div className="flex flex-col space-y-4">
                <a href="tel:+919411XXXXXX" className="text-accent underline font-bold hover:text-white transition-colors">Call our experts directly</a>
                <button 
                  onClick={openQuote}
                  className="bg-primary text-white py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-accent transition-colors shadow-lg shadow-primary/20"
                >
                  Request a Quote
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className={`border rounded-2xl transition-all duration-300 ${activeIndex === index ? 'bg-primary/5 border-primary/30' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="w-full text-left px-8 py-6 flex justify-between items-center group"
                >
                  <span className="font-bold text-lg text-white group-hover:text-primary transition-colors">{faq.question}</span>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeIndex === index ? 'bg-primary text-white rotate-180' : 'bg-white/10 text-white/50'}`}>
                    {activeIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 pt-0 border-t border-white/10 mt-2">
                        <p className="text-white/60 leading-relaxed pt-6">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
