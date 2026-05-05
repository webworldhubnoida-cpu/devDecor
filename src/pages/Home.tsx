import { motion } from 'motion/react';
import { HeroSlider } from '@/src/components/home/HeroSlider';
import { Stats } from '@/src/components/home/Stats';
import { HomeAbout } from '@/src/components/home/HomeAbout';
import { WhoWeAre } from '@/src/components/home/WhoWeAre';
import { ServicesGrid } from '@/src/components/home/ServicesGrid';
import { WhyChooseUs } from '@/src/components/home/WhyChooseUs';
import { OurProcess } from '@/src/components/home/OurProcess';
import { BusinessProfile } from '@/src/components/home/BusinessProfile';
import { FAQSection } from '@/src/components/home/FAQSection';
import { Testimonials } from '@/src/components/home/Testimonials';
import { TeamHorizontal } from '@/src/components/home/TeamHorizontal';
import { ContactSection } from '@/src/components/home/ContactSection'; // We'll create this next
import { MapSection } from '@/src/components/shared/MapSection';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="hidden"
      className="flex flex-col w-full"
    >
      <HeroSlider />
      
      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <Stats />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <HomeAbout />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <WhoWeAre />
      </motion.div>
      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <ServicesGrid />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <WhyChooseUs />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <OurProcess />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <BusinessProfile />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <FAQSection />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <Testimonials />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <TeamHorizontal />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <ContactSection />
      </motion.div>

      <MapSection />
    </motion.main>
  );
}
