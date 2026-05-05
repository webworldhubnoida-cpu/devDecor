import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function WhatsAppButton() {
  const phoneNumber = COMPANY_INFO.contact.phones[0].number.replace(/[^0-9]/g, ''); 
  const message = `Hello ${COMPANY_INFO.shortName}, I am interested in your services.`;
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer noopener"
      className="fixed bottom-6 right-6 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ y: -5 }}
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-8 h-8 fill-current" />
      <span className="absolute right-full mr-4 bg-white text-black px-3 py-1.5 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
        Chat with Us
      </span>
    </motion.a>
  );
}
