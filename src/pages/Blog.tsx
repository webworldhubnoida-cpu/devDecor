import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const posts = [
  {
    title: 'Why ACP is the Best Choice for Exterior Cladding in 2024',
    excerpt: 'Detailed analysis of why Architectural Aluminium Composite Panels are dominating the modern construction landscape.',
    date: 'May 10, 2024',
    author: 'Devendra Singh',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'How to Maintain Your Aluminium Windows for Longevity',
    excerpt: 'Simple tips and tricks to keep your powder-coated aluminium frames looking brand new for decades.',
    date: 'April 28, 2024',
    author: 'Rahul Choudhary',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Modern Office Partitioning Trends in Uttar Pradesh',
    excerpt: 'The rise of glass-aluminium cabins and modular wall systems in Aligarh and beyond.',
    date: 'March 15, 2024',
    author: 'Sameer Khan',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Blog() {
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
          <span className="text-accent font-bold uppercase tracking-[0.4em] text-sm mb-6 block">Industry Insights</span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8">Our <span className="text-primary">Blog</span>.</h1>
          <p className="text-white/50 text-lg">Expert advice, industry trends, and company news from the world of fabrication and decor.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {posts.map((post, i) => (
             <motion.article 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-background-muted border border-white/5 rounded-[2rem] overflow-hidden group hover:border-primary/50 transition-all"
             >
                <div className="h-64 overflow-hidden relative">
                   <img 
                     src={post.image} 
                     alt={post.title} 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                     referrerPolicy="no-referrer"
                   />
                   <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase py-1 px-3 rounded-full transform -rotate-1 shadow-lg">New Post</div>
                </div>
                <div className="p-8">
                   <div className="flex items-center space-x-4 mb-4 text-[10px] uppercase font-bold tracking-widest text-white/40">
                      <div className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {post.date}</div>
                      <div className="flex items-center"><User className="w-3 h-3 mr-1" /> {post.author}</div>
                   </div>
                   <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors leading-snug">{post.title}</h3>
                   <p className="text-white/50 text-sm leading-relaxed mb-8">{post.excerpt}</p>
                   <button className="flex items-center text-accent text-xs font-bold uppercase tracking-wider group/link">
                      Read Article
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                   </button>
                </div>
             </motion.article>
           ))}
        </div>
      </div>
    </motion.div>
  );
}
