import { motion } from 'motion/react';
import { PencilRuler, Hammer, ClipboardCheck, Truck } from 'lucide-react';

const steps = [
  {
    title: 'Consultation & Design',
    desc: 'We understand your vision, take measurements, and provide 3D design concepts.',
    icon: PencilRuler,
    color: 'text-blue-400'
  },
  {
    title: 'Precision Fabrication',
    desc: 'Our skilled craftsmen fabricate the components using high-grade aluminium and tools.',
    icon: Hammer,
    color: 'text-accent'
  },
  {
    title: 'Quality Inspection',
    desc: 'Every piece undergo rigorous testing for durability, alignment, and finishing quality.',
    icon: ClipboardCheck,
    color: 'text-white'
  },
  {
    title: 'Installation & Delivery',
    desc: 'Our professional team ensures dust-free and precise installation within the deadline.',
    icon: Truck,
    color: 'text-green-400'
  }
];

export function OurProcess() {
  return (
    <section className="section-padding bg-background-dark relative overflow-hidden" id="our-process">
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -translate-y-1/2 -translate-x-1/2" />
      
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Our Seamless Process</h2>
          <p className="text-white/60">Experience transparency and efficiency from the first consultation to the final handover.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[15%] right-[15%] h-[2px] bg-white/10" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center relative"
            >
              <div className="w-24 h-24 bg-background-muted border-2 border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 relative z-20 group-hover:border-primary transition-colors">
                <step.icon className={`w-10 h-10 ${step.color}`} />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-white border-4 border-background-dark">
                  0{index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
