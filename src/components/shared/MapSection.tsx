import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function MapSection() {
  return (
    <section className="h-[500px] w-full relative overflow-hidden group" id="google-map">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d442.2045558102381!2d78.1022022!3d27.905252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974a5a9066a1967%3A0xd19f01d9214099fa!2sDev%20Decor%20And%20Aluminum%20Fabricators!5e0!3m2!1sen!2sin!4v1714913253240!5m2!1sen!2sin" 
        width="100%" 
        height="100%" 
        allowFullScreen={false} 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        title="Office Location"
      ></iframe>
 
    </section>
  );
}
