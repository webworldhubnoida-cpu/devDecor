import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { services } from '@/src/constants/services';

import { useQuote } from '@/src/context/QuoteContext';

export function Navbar() {
  const { openQuote } = useQuote();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setIsServicesOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen 
          ? 'bg-white/95 backdrop-blur-lg shadow-xl py-2 md:py-3 border-b border-gray-100' 
          : 'bg-white py-4 md:py-5 border-b border-gray-100'
      }`}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group relative">
  <motion.div
    animate={{ 
      scale: isScrolled ? 0.85 : 1,
      y: isScrolled ? -2 : 0
    }}
    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    className="flex items-center"
  >
    <img 
      src="/gallery/logo.png" 
      alt="Dev Decor Logo" 
      className="h-14 md:h-14 w-auto object-contain" 
    />
  </motion.div>
</Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavLink to="/" className={({ isActive }) => `text-sm font-bold transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-gray-800'}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `text-sm font-bold transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-gray-800'}`}>About</NavLink>
            
            <div className="relative group" onMouseEnter={() => setIsServicesOpen(true)} onMouseLeave={() => setIsServicesOpen(false)}>
              <button 
                className={`flex items-center space-x-1 text-sm font-bold hover:text-primary transition-colors ${location.pathname.startsWith('/services') ? 'text-primary' : 'text-gray-800'}`}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-64 bg-white border border-gray-100 rounded-xl shadow-2xl mt-2 overflow-hidden py-2"
                  >
                    <NavLink to="/services" className="block px-4 py-2 text-sm text-gray-800 hover:bg-primary/5 hover:text-primary transition-all font-bold">
                      All Services
                    </NavLink>
                    <div className="h-[1px] bg-gray-100 my-1"></div>
                    {services.map((service) => (
                      <NavLink 
                        key={service.id} 
                        to={`/services/${service.slug}`} 
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-primary/5 hover:text-primary transition-all font-bold"
                      >
                        {service.title}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(2).map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path} 
                className={({ isActive }) => `text-sm font-bold transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-gray-800'}`}
              >
                {link.name}
              </NavLink>
            ))}
            
            <button 
              onClick={openQuote}
              className="bg-primary hover:bg-accent text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:shadow-[0_0_20px_rgba(30,111,185,0.4)]"
            >
              Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-800 hover:text-primary transition-colors"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <NavLink 
                  key={link.path} 
                  to={link.path} 
                  className={({ isActive }) => `block px-3 py-3 text-base font-bold rounded-lg transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-primary'}`}
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-2">
                <button 
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="w-full flex justify-between items-center px-3 py-3 text-base font-bold text-gray-600 hover:bg-gray-50 rounded-lg"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-6 space-y-1 bg-gray-50 rounded-lg mt-1"
                    >
                      <NavLink to="/services" className="block px-3 py-2 text-sm text-gray-600 hover:text-primary font-bold">All Services</NavLink>
                      {services.map((service) => (
                        <NavLink key={service.id} to={`/services/${service.slug}`} className="block px-3 py-2 text-sm text-gray-600 hover:text-primary font-bold">
                          {service.title}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="pt-4 px-3">
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    openQuote();
                  }}
                  className="block w-full bg-primary text-center text-white py-3 rounded-lg font-bold"
                >
                  Get a Free Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
