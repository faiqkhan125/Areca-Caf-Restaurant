import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 px-4 md:px-6 bg-areca-dark relative overflow-hidden">
      {/* Decorative Palm Pattern (Subtle) */}
      <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 opacity-5 pointer-events-none rotate-45">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" d="M40,-62.1C53.3,-55.1,66.6,-47.5,74.1,-35.9C81.6,-24.3,83.3,-8.7,80.1,5.8C76.9,20.3,68.8,33.7,58.3,44.1C47.8,54.5,34.9,61.9,21.3,66.8C7.7,71.7,-6.6,74.1,-20.5,71.1C-34.4,68.1,-47.9,59.7,-58.5,48.5C-69.1,37.3,-76.8,23.3,-79.8,8.2C-82.8,-6.9,-81.1,-23.1,-73.1,-36.5C-65.1,-49.9,-50.8,-60.5,-36.4,-67.1C-22,-73.7,-7.5,-76.3,3.9,-82.1C15.3,-87.9,30.6,-96.9,40,-62.1Z" transform="translate(100 100)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Images Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80"
              alt="Areca Interior"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden aspect-[3/4] mt-12 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
              alt="Areca Food"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="text-areca-gold font-bold uppercase tracking-[0.3em] text-xs">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              A Culinary Haven in the <br />
              <span className="text-areca-terracotta italic">Heart of Karachi</span>
            </h2>
          </div>
          
          <p className="text-areca-beige/70 text-lg leading-relaxed font-light">
            Areca Café & Restaurant is more than just a place to eat; it's a destination for those who appreciate 
            the finer things in life. Nestled in Gulistan-e-Johar, we offer a unique escape from the city's hustle.
          </p>
          
          <p className="text-areca-beige/70 text-lg leading-relaxed font-light">
            From our meticulously crafted desi specialties to our modern multi-cuisine dishes and refreshing mocktails, 
            every element is designed to delight your senses. Whether you're here for a family dinner, a date night, 
            or a relaxing sheesha session with friends, our aesthetic and cozy environment provides the perfect backdrop.
          </p>

          <div className="grid grid-cols-2 gap-8 pt-6">
            <div>
              <h4 className="text-areca-gold text-3xl font-serif font-bold">100+</h4>
              <p className="text-areca-beige/50 text-xs uppercase tracking-widest mt-1">Unique Dishes</p>
            </div>
            <div>
              <h4 className="text-areca-gold text-3xl font-serif font-bold">Aesthetic</h4>
              <p className="text-areca-beige/50 text-xs uppercase tracking-widest mt-1">Vibrant Vibe</p>
            </div>
          </div>

          <button className="inline-flex items-center space-x-4 group">
            <span className="bg-areca-gold text-areca-dark w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-areca-terracotta group-hover:text-white transition-colors">
              →
            </span>
            <span className="text-sm font-bold uppercase tracking-widest group-hover:text-areca-gold transition-colors">
              Discover More
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
