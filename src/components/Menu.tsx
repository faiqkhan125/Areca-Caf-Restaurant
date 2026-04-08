import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const categories = [
  'All',
  'Starters',
  'Desi Specialties',
  'Grills & BBQ',
  'Burgers',
  'Main Course',
  'Mocktails',
  'Iftar Platters',
];

const menuItems = [
  {
    id: 1,
    name: 'Bihari Boti',
    category: 'Desi Specialties',
    price: 'Rs. 850',
    description: 'Tender beef chunks marinated in traditional spices and yogurt, grilled to perfection.',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: 'Areca Special Platter',
    category: 'Grills & BBQ',
    price: 'Rs. 2,499',
    description: 'A grand assortment of our best kebabs, tikkas, and grills served with special dips.',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58b34ecdf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'Dynamite Shrimp',
    category: 'Starters',
    price: 'Rs. 1,150',
    description: 'Crispy fried shrimp tossed in our signature spicy dynamite sauce.',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: 'Royal Iftar Platter',
    category: 'Iftar Platters',
    price: 'Rs. 1,850',
    description: 'A complete meal with dates, pakoras, fruit chaat, rolls, and a choice of main course.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Turkish Adana Kebab',
    category: 'Grills & BBQ',
    price: 'Rs. 1,250',
    description: 'Hand-minced meat kebab mounted on a wide iron skewer and grilled over charcoal.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: 'Classic Beef Burger',
    category: 'Burgers',
    price: 'Rs. 750',
    description: 'Juicy beef patty with melted cheese, fresh lettuce, and our house-made burger sauce.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    name: 'Chicken Karahi',
    category: 'Main Course',
    price: 'Rs. 1,450',
    description: 'Traditional wok-cooked chicken in a rich tomato and ginger-based gravy.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    name: 'Mint Mojito',
    category: 'Mocktails',
    price: 'Rs. 450',
    description: 'Refreshing blend of fresh mint, lime, and soda served over crushed ice.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 9,
    name: 'Turkish Coffee',
    category: 'Mocktails',
    price: 'Rs. 350',
    description: 'Authentic strong Turkish coffee brewed in a traditional cezve.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-16 md:py-24 px-4 md:px-6 bg-areca-brown/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16 space-y-4">
          <span className="text-areca-gold font-bold uppercase tracking-[0.3em] text-xs">Exquisite Flavors</span>
          <h2 className="text-3xl md:text-6xl font-serif font-bold">Our Signature Menu</h2>
          <div className="w-24 h-1 bg-areca-terracotta mx-auto rounded-full"></div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all border',
                activeCategory === category
                  ? 'bg-areca-gold border-areca-gold text-areca-dark shadow-lg shadow-areca-gold/20'
                  : 'bg-transparent border-areca-beige/20 text-areca-beige/60 hover:border-areca-gold hover:text-areca-gold'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group bg-areca-dark/40 rounded-3xl overflow-hidden border border-areca-beige/5 hover:border-areca-gold/30 transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-areca-terracotta text-white px-4 py-1 rounded-full text-sm font-bold">
                    {item.price}
                  </div>
                </div>
                <div className="p-8 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-serif font-bold text-areca-beige group-hover:text-areca-gold transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-areca-beige/50 text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                  <button className="pt-4 text-areca-gold text-xs font-bold uppercase tracking-widest flex items-center space-x-2 hover:translate-x-2 transition-transform">
                    <span>Order Now</span>
                    <span>→</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <button className="bg-transparent border border-areca-gold text-areca-gold hover:bg-areca-gold hover:text-areca-dark px-12 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all">
            Download Full Menu (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
