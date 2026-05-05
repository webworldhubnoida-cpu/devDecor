import { motion } from 'motion/react';
import { Camera } from 'lucide-react';

const galleryPhotos = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12',
  'https://images.unsplash.com/photo-1541888946425-d81bb19480c5',
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122',
  'https://images.unsplash.com/photo-1497366216548-37526070297c',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
  'https://images.unsplash.com/photo-1540304453524-74873997ac5b',
  'https://images.unsplash.com/photo-1621605815841-aa897v480332',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
];

export default function Gallery() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-background-dark min-h-screen pt-32 pb-20"
    >
      <div className="container-custom">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-accent font-bold uppercase tracking-[0.4em] text-sm mb-6 block">Visual Showcase</span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8">Our <span className="text-primary">Gallery</span>.</h1>
          <p className="text-white/50 text-lg">A visual journey through our workshops, finished projects, and the fine details of our craftsmanship.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
           {galleryPhotos.map((url, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.05 }}
               className="relative group rounded-3xl overflow-hidden break-inside-avoid border border-white/5 bg-white/5"
             >
                <img 
                  src={`${url}?q=80&w=800&auto=format&fit=crop`} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                      <Camera className="w-6 h-6" />
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </motion.div>
  );
}
