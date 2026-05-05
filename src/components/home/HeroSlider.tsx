import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

import { useQuote } from '@/src/context/QuoteContext';

const slides = [
  {
    title: 'Precision Aluminium Fabrication',
    subtitle: 'High-quality engineering for modern architecture and sustainable building solutions.',
    image: 'https://3.imimg.com/data3/HK/XR/MY-11746936/aluminum-door-fabrication.jpg',
    cta: 'Our Services',
    link: '/services'
  },
  {
    title: 'Elegant Interior Solutions',
    subtitle: 'From false ceilings to premium flooring, we transform your spaces into luxury.',
    image: 'https://pinoyhousedesigns.com/wp-content/uploads/2018/03/AEID110.jpg',
    cta: 'View Gallery',
    link: '/gallery'
  },
  {
    title: 'ACP Elevation Specialists',
    subtitle: 'Transforming building exteriors with durable and modern cladding systems.',
    image: 'https://www.maplacp.com/wp-content/uploads/2024/04/acp-panels-1024x655.webp',
    cta: 'Get Quote',
    isQuote: true
  }
];

export function HeroSlider() {
  const { openQuote } = useQuote();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <section className="relative w-full h-[80vh] min-h-[500px] md:h-auto md:aspect-video overflow-hidden" id="hero-slider">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 z-20 flex items-center">
        <div className="container-custom w-full">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="max-w-4xl text-left"
          >
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-accent font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-6 block"
            >
              Aligarh's Finest Fabricators
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-4xl sm:text-5xl md:text-8xl lg:text-9xl font-black text-white mb-6 md:mb-8 leading-[0.9] tracking-tighter"
            >
              {slides[current].title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-base md:text-2xl text-white/70 mb-8 md:mb-12 max-w-2xl leading-relaxed"
            >
              {slides[current].subtitle}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-start"
            >
              {slides[current].isQuote ? (
                <button
                  onClick={openQuote}
                  className="bg-primary hover:bg-accent text-white px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg flex items-center justify-center transition-all group"
                >
                  {slides[current].cta}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              ) : (
                <Link
                  to={slides[current].link || '/'}
                  className="bg-primary hover:bg-accent text-white px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg flex items-center justify-center transition-all group"
                >
                  {slides[current].cta}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              )}
              <a
                href={`tel:${COMPANY_INFO.contact.phones[0].number.replace(/\s+/g, '')}`}
                className="border-2 border-white/20 hover:border-white text-white px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg flex items-center justify-center transition-all bg-white/5 backdrop-blur-sm"
              >
                Call Now
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-6 md:bottom-12 right-6 md:right-12 z-30 flex space-x-3 md:space-x-4">
        <button
          onClick={prevSlide}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-12 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 transition-all duration-300 rounded-full ${
              current === index ? 'w-12 bg-accent' : 'w-6 bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
