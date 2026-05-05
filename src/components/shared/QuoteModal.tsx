import { motion, AnimatePresence } from 'motion/react';
import { X, Send, User, Mail, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useQuote } from '@/src/context/QuoteContext';
import React, { useState } from 'react';

export function QuoteModal() {
  const { isOpen, closeQuote } = useQuote();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuote}
          className="absolute inset-0 bg-background-dark/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
        >
          {/* Close Button */}
          <button 
            onClick={closeQuote}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <div className="grid grid-cols-1 md:grid-cols-5 h-full">
              {/* Sidebar Info */}
              <div className="hidden md:flex md:col-span-2 bg-primary p-10 flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black text-white leading-tight mb-4">Request a<br />Personalized Quote</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Tell us about your project requirements and our engineering team will get back to you within 24 hours.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Expert Consultation</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Transparent Pricing</span>
                  </div>
                </div>
              </div>

              {/* Form Content */}
              <div className="md:col-span-3 p-8 md:p-10">
                <div className="mb-8 block md:hidden">
                  <h3 className="text-2xl font-black text-white">Get a Quote</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <input 
                          required
                          type="email" 
                          placeholder="john@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary transition-colors text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <input 
                          required
                          type="tel" 
                          placeholder="+91 94XX XXX XXX"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary transition-colors text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Project Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-6 w-4 h-4 text-white/20" />
                      <textarea 
                        required
                        placeholder="Tell us about your requirements..."
                        rows={4}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary transition-colors text-sm resize-none"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full btn-primary py-5 rounded-2xl flex items-center justify-center gap-3 font-bold uppercase tracking-widest text-xs group"
                  >
                    Submit Request
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="p-16 text-center">
              <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/30">
                <CheckCircle2 className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">Request Received!</h3>
              <p className="text-white/60 mb-10 max-w-sm mx-auto">
                Thank you for reaching out. Our team has received your request and will contact you shortly to discuss your vision.
              </p>
              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  closeQuote();
                }}
                className="btn-primary px-10 py-4"
              >
                Back to Website
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
