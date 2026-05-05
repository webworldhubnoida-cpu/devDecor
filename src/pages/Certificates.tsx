import { motion } from 'motion/react';
import { FileText, Download, Eye, Award } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants/companyInfo';

const certificates = [
  {
    id: 'udyam',
    title: 'Udyam Registration',
    number: COMPANY_INFO.compliance.udyam,
    description: 'Micro, Small and Medium Enterprises Registration Certificate, Government of India.',
    icon: Award,
    color: 'from-blue-500/20 to-blue-600/5',
    borderColor: 'border-blue-500/20',
    fileUrl: '#' // Replace with actual file link
  },
  {
    id: 'gst',
    title: 'GST Registration',
    number: COMPANY_INFO.compliance.gstin,
    description: 'Goods and Services Tax Registration Certificate issued by the Department of Revenue.',
    icon: FileText,
    color: 'from-primary/20 to-primary/5',
    borderColor: 'border-primary/20',
    fileUrl: '#' // Replace with actual file link
  }
];

export default function Certificates() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-accent/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mb-16">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block"
          >
            Compliance & Trust
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white leading-tight mb-6"
          >
            Official <span className="text-accent underline decoration-primary/30 underline-offset-8">Certifications</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg md:text-xl leading-relaxed"
          >
            We maintain complete transparency and regulatory compliance in all our business operations. View or download our official registration documents below.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className={`group relative bg-white/5 border ${cert.borderColor} rounded-[2.5rem] p-10 overflow-hidden hover:bg-white/[0.08] transition-all duration-500`}
            >
              {/* Decorative Glow */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${cert.color} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all duration-500 transform group-hover:rotate-6">
                  <cert.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{cert.title}</h3>
                <p className="text-primary font-mono text-xs mb-6 opacity-70 uppercase tracking-wider">{cert.number}</p>
                <p className="text-white/40 text-sm leading-relaxed mb-10 min-h-[60px]">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-4 pt-6 border-t border-white/5">
                  <button 
                    onClick={() => window.open(cert.fileUrl, '_blank')}
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-white font-bold text-xs uppercase tracking-widest transition-all hover:-translate-y-1"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <a 
                    href={cert.fileUrl} 
                    download 
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary hover:bg-accent rounded-2xl text-white font-bold text-xs uppercase tracking-widest transition-all hover:-translate-y-1 shadow-lg shadow-primary/20"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 p-8 rounded-3xl bg-white/[0.02] border border-white/5 text-center"
        >
          <p className="text-white/30 text-sm">
            For any further verification or business inquiries, please contact our administrative office at <span className="text-primary">{COMPANY_INFO.contact.emails[0].address}</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
