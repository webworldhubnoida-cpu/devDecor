import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Package, Mail, Phone, MapPin, Facebook, Instagram, Twitter, ChevronRight, Youtube, Linkedin } from 'lucide-react';
import { services } from '@/src/constants/services';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Re-initialize Google Translate if the script is already loaded
    // but the element wasn't ready when it first ran
    const google = (window as any).google;
    if (google && google.translate && google.translate.TranslateElement) {
      new google.translate.TranslateElement(
        { pageLanguage: 'en' },
        'google_translate_element'
      );
    }
  }, []);
  
  return (
    <footer className="bg-background-muted border-t border-white/10 pt-16 pb-8" id="main-footer">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="group inline-block">
              <div className="w-20 h-20 md:w-20 md:h-20 flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                <img src="/gallery/logo.png" alt="Dev Decor Logo" className="w-full h-full object-contain" />
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Leading the way in aluminium fabrication and interior decor in Aligarh. We blend craftsmanship with modern technology to deliver premium solutions for residential and commercial spaces.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={COMPANY_INFO.socials.youtube} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Youtube className="w-4 h-4" />
              </a>
              <a href={COMPANY_INFO.socials.twitter} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Projects', 'Gallery', 'Blog', 'Certificates', 'FAQ', 'Contact'].map((item) => (
                <li key={item}>
                  <NavLink to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-white/60 hover:text-accent transition-colors flex items-center group text-sm">
                    <ChevronRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                    {item === 'Certificates' ? 'Our Certificates' : item}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Our Services</h3>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.id}>
                  <NavLink to={`/services/${service.slug}`} className="text-white/60 hover:text-accent transition-colors flex items-center group text-sm">
                    <ChevronRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                    {service.title}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="pt-1 border-t border-white/5 mt-1">
              <div id="google_translate_element"></div>
            </div>
            
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-accent shrink-0" />
                <a href={COMPANY_INFO.contact.maps} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                  {COMPANY_INFO.contact.addresses[0].text}
                </a>
              </li>
              <li className="flex flex-col space-y-2">
                {COMPANY_INFO.contact.phones.map((phone) => (
                  <div key={phone.number} className="flex items-center">
                    <Phone className="w-5 h-5 mr-3 text-accent shrink-0" />
                    <a href={`tel:${phone.number.replace(/\s+/g, '')}`} className="text-white/60 hover:text-white transition-colors">
                      {phone.number} <span className="text-[10px] opacity-50 ml-1">({phone.label})</span>
                    </a>
                  </div>
                ))}
              </li>
              <li className="flex flex-col space-y-2">
                {COMPANY_INFO.contact.emails.map((email) => (
                  <div key={email.address} className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-accent shrink-0" />
                    <a href={`mailto:${email.address}`} className="text-white/60 hover:text-white transition-colors truncate">
                      {email.address}
                    </a>
                  </div>
                ))}
              </li>
            </ul>
            <div className="pt-8 border-t border-white/5 mt-6">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 mb-3">Visitor Count</p>
              <div className="inline-flex items-center bg-white/5 px-4 py-2 rounded-xl border border-white/5 group hover:border-primary/30 transition-all">
              10
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 text-center md:text-left">
          <p>© {currentYear} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <a 
              href="https://www.webworldhub.co.in/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-accent transition-colors font-medium"
            >
              Design & Development By Web World Hub
            </a>
            <span className="hidden md:inline text-white/10">|</span>
            <p>Designed with excellence for premium interiors.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
