import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background-dark min-h-screen flex items-center justify-center p-4"
    >
      <div className="text-center">
        <h1 className="text-9xl font-black text-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none">404</h1>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Page Not Found</h2>
          <p className="text-white/60 mb-10 max-w-md mx-auto">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
          <Link 
            to="/" 
            className="inline-flex items-center bg-primary hover:bg-accent text-white px-8 py-4 rounded-xl font-bold transition-all group shadow-xl shadow-primary/20"
          >
            <ArrowLeft className="mr-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Safety
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
