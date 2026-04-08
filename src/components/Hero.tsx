import { motion } from 'motion/react';
import { ChevronDown, MapPin, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80"
          alt="Areca Ambiance"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-areca-dark/80 via-areca-dark/40 to-areca-dark"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-areca-gold/30 bg-areca-gold/10 text-areca-gold text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-6">
            Your Hidden Escape in Johar
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-serif font-bold text-areca-beige leading-[1.1] md:leading-[0.9] mb-8 tracking-tighter">
            Where Great Food & <br />
            <span className="text-areca-gold italic">Warm Vibes</span> Meet
          </h1>
          <p className="text-lg md:text-xl text-areca-beige/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Experience the perfect blend of aesthetic ambiance, authentic desi flavors, 
            and modern Middle Eastern hospitality in the heart of Karachi.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-areca-terracotta hover:bg-areca-terracotta/90 text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all shadow-xl shadow-areca-terracotta/30">
              View Menu
            </button>
            <button className="w-full sm:w-auto bg-transparent border border-areca-beige/30 hover:border-areca-gold hover:text-areca-gold text-areca-beige px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all">
              Book a Table
            </button>
          </div>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-0 right-0 hidden md:flex justify-center items-center space-x-12 text-xs uppercase tracking-[0.2em] text-areca-beige/50"
        >
          <div className="flex items-center space-x-2">
            <MapPin size={14} className="text-areca-gold" />
            <span>Block 1, Gulistan-e-Johar, Karachi</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={14} className="text-areca-gold" />
            <span>Open Daily: 4:00 PM - 2:00 AM</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-areca-gold/50 cursor-pointer"
        >
          <ChevronDown size={32} />
        </motion.div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
      `}</style>
    </section>
  );
}
