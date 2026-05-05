import { motion } from 'motion/react';
import { ExternalLink, Star } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

export function BusinessProfile() {
  return (
    <section className="section-padding bg-background-muted" id="business-profile">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Online Presence</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Find Us on India's Biggest <span className="text-primary">Marketplaces</span>.
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              We are recognized and highly rated across major business directories. Visit our official profiles to see more reviews, catalogs, and verified business credentials.
            </p>
            <div className="flex flex-wrap gap-4">
               <div className="flex items-center bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                 <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                 <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                 <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                 <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                 <Star className="w-4 h-4 text-yellow-500 fill-current mr-2" />
                 <span className="text-white font-bold text-sm">4.8 / 5 Rating</span>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:col-span-1">
            <motion.a 
              href={COMPANY_INFO.directories.indiamart} 
              target="_blank"
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-primary/50 transition-all group overflow-hidden relative"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
              <div className="w-16 h-16 bg-[#2e3192] rounded-2xl flex items-center justify-center p-3 mb-6">
                <span className="text-white font-black text-2xl">IM</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">IndiaMART</h3>
              <p className="text-white/40 text-sm mb-6 uppercase font-bold tracking-widest">Verified Supplier</p>
              <div className="flex items-center text-accent font-bold group-hover:text-white transition-colors">
                View Catalog
                <ExternalLink className="ml-2 w-4 h-4" />
              </div>
            </motion.a>

            <motion.a 
              href={COMPANY_INFO.directories.justdial} 
              target="_blank"
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-[#ff6a00]/50 transition-all group overflow-hidden relative"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#ff6a00]/10 rounded-full blur-2xl group-hover:bg-[#ff6a00]/20 transition-all"></div>
              <div className="w-16 h-16 bg-[#ff6a00] rounded-2xl flex items-center justify-center p-4 mb-6">
                <span className="text-white font-black text-2xl">JD</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">JustDial</h3>
              <p className="text-white/40 text-sm mb-6 uppercase font-bold tracking-widest">Top Rated</p>
              <div className="flex items-center text-[#ff6a00] font-bold group-hover:text-white transition-colors">
                Check Reviews
                <ExternalLink className="ml-2 w-4 h-4" />
              </div>
            </motion.a>

            <motion.a 
              href={COMPANY_INFO.directories.tradeindia} 
              target="_blank"
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-blue-400/50 transition-all group overflow-hidden relative sm:col-span-2 lg:col-span-1"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-400/10 rounded-full blur-2xl group-hover:bg-blue-400/20 transition-all"></div>
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center p-4 mb-6 text-white font-black text-2xl">
                TI
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">TradeIndia</h3>
              <p className="text-white/40 text-sm mb-6 uppercase font-bold tracking-widest">Premium Member</p>
              <div className="flex items-center text-blue-400 font-bold group-hover:text-white transition-colors">
                Browse Products
                <ExternalLink className="ml-2 w-4 h-4" />
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
