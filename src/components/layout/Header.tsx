import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, ShieldCheck, Linkedin, Youtube } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function Header() {
  const mainPhone = COMPANY_INFO.contact.phones[0].number;
  const mainEmail = COMPANY_INFO.contact.emails[0].address;

  return (
    <div className="bg-primary-dark text-white py-2 px-4 text-[10px] md:text-xs font-medium border-b border-white/10 hidden md:block" id="top-header">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="flex items-center group">
            <Phone className="w-3 h-3 mr-2 text-accent" />
            <a href={`tel:${mainPhone.replace(/\s+/g, '')}`} className="hover:text-accent transition-colors">{mainPhone}</a>
          </div>
          <div className="flex items-center group">
            <Mail className="w-3 h-3 mr-2 text-accent" />
            <a href={`mailto:${mainEmail}`} className="hover:text-accent transition-colors">{mainEmail}</a>
          </div>
          <div className="flex items-center group">
            <MapPin className="w-3 h-3 mr-2 text-accent" />
            <span>Aligarh, UP</span>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center text-white/70">
             <ShieldCheck className="w-3 h-3 mr-1 text-accent" />
             <span className="uppercase tracking-wider mr-4">GST: {COMPANY_INFO.compliance.gstin}</span>
             <span className="uppercase tracking-wider">{COMPANY_INFO.compliance.udyam}</span>
          </div>
          <div className="flex items-center space-x-3 border-l border-white/20 pl-6">
            <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
            <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
            <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Linkedin className="w-3.5 h-3.5" /></a>
            <a href={COMPANY_INFO.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Youtube className="w-3.5 h-3.5" /></a>
            <a href={COMPANY_INFO.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Twitter className="w-3.5 h-3.5" /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
