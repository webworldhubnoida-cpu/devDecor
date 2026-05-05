import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function ContactSection() {
  return (
    <section className="py-16 md:py-24 bg-background-dark overflow-hidden" id="contact-section">
      <div className="container-custom">
        <div className="bg-background-muted rounded-3xl md:rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl relative">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="p-8 md:p-16 relative z-10">
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Ready to Start Your Project?</h2>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none text-white transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 XXXXX XXXXX" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none text-white transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Service Interested In</label>
                  <select defaultValue="" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none text-white/60 transition-all appearance-none cursor-pointer">
                    <option value="" disabled>Select a Service</option>
                    <option value="acp">ACP Elevation</option>
                    <option value="doors">Aluminium Doors & Windows</option>
                    <option value="ceiling">False Ceiling</option>
                    <option value="panels">Wall Panels & Partitions</option>
                    <option value="flooring">Flooring Solutions</option>
                    <option value="blinds">Blinds & Wallpapers</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Your Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Describe your requirements..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none text-white transition-all resize-none"
                  ></textarea>
                </div>

                <button className="w-full bg-primary hover:bg-accent text-white py-5 rounded-xl font-bold flex items-center justify-center transition-all group shadow-xl">
                  Send Inquiry
                  <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Info Panel */}
            <div className="bg-primary p-8 md:p-16 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <h3 className="text-3xl font-black text-white mb-8">Contact Information</h3>
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0 mr-6">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mb-1">Call Us</p>
                      {COMPANY_INFO.contact.phones.map(phone => (
                        <p key={phone.number} className="text-white text-xl font-bold">{phone.number}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0 mr-6">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mb-1">Email Us</p>
                      {COMPANY_INFO.contact.emails.map(email => (
                        <p key={email.address} className="text-white text-lg font-bold">{email.address}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0 mr-6">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mb-1">Visit Office</p>
                      <p className="text-white text-lg font-bold leading-relaxed">{COMPANY_INFO.contact.addresses[0].text}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-12 md:pt-0">
                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/10">
                  <h4 className="text-white font-bold mb-2">Service Area</h4>
                  <p className="text-white/70 text-sm">Providing premium fabrication services across Aligarh, Hathras, Bulandshahr, and nearby Uttar Pradesh regions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
