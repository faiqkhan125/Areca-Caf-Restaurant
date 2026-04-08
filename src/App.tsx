/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { cn } from '@/src/lib/utils';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <main className={cn(
      "min-h-screen selection:bg-areca-gold selection:text-areca-dark transition-colors duration-500",
      isDarkMode ? "bg-areca-dark text-areca-beige" : "bg-areca-beige text-areca-dark"
    )}>
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Hero />
      <About />
      <Menu />
      
      {/* Gallery Section (Simple) */}
      <section id="gallery" className="py-16 md:py-24 px-4 md:px-6 bg-areca-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16 space-y-4">
            <span className="text-areca-gold font-bold uppercase tracking-[0.3em] text-xs">Visual Journey</span>
            <h2 className="text-3xl md:text-6xl font-serif font-bold">Our Ambiance</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2 lg:row-span-2 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80" 
                alt="Areca Seating" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80" 
                alt="Areca Coffee" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" 
                alt="Areca Food" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-2xl aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=1200&q=80" 
                alt="Areca Interior" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-areca-brown/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16 space-y-4">
            <span className="text-areca-gold font-bold uppercase tracking-[0.3em] text-xs">Guest Experiences</span>
            <h2 className="text-3xl md:text-6xl font-serif font-bold">What Our Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Ahmed",
                text: "The best aesthetic spot in Johar! The Bihari Boti was melt-in-the-mouth and the ambiance is just magical at night.",
                rating: 5
              },
              {
                name: "Zain Malik",
                text: "Perfect place for a friends' hangout. The sheesha is smooth and the Turkish coffee is authentic. Highly recommended!",
                rating: 5
              },
              {
                name: "Fatima Khan",
                text: "Love the vibrant vibes and the food quality. The Iftar platter was very generous and delicious.",
                rating: 4
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-areca-dark/40 p-10 rounded-3xl border border-areca-beige/5 space-y-6">
                <div className="flex text-areca-gold">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-areca-beige/70 italic font-light leading-relaxed">"{testimonial.text}"</p>
                <div className="pt-4 border-t border-areca-beige/5">
                  <p className="font-serif font-bold text-areca-beige">{testimonial.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-areca-beige/30">Verified Guest</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-16 md:py-24 px-4 md:px-6 bg-areca-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80" 
            alt="Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8 md:space-y-12">
          <div className="space-y-4">
            <span className="text-areca-gold font-bold uppercase tracking-[0.3em] text-xs">Reserve Your Spot</span>
            <h2 className="text-3xl md:text-7xl font-serif font-bold">Book a Table</h2>
            <p className="text-areca-beige/60 max-w-xl mx-auto text-sm md:text-base">
              Planning a special evening? Secure your table at Areca for an unforgettable dining experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <input type="text" placeholder="Your Name" className="bg-areca-beige/5 border border-areca-beige/10 rounded-xl px-6 py-4 focus:outline-none focus:border-areca-gold transition-colors" />
            <input type="date" className="bg-areca-beige/5 border border-areca-beige/10 rounded-xl px-6 py-4 focus:outline-none focus:border-areca-gold transition-colors" />
            <select className="bg-areca-beige/5 border border-areca-beige/10 rounded-xl px-6 py-4 focus:outline-none focus:border-areca-gold transition-colors appearance-none">
              <option>2 Persons</option>
              <option>4 Persons</option>
              <option>6+ Persons</option>
            </select>
          </div>
          
          <button className="bg-areca-terracotta hover:bg-areca-terracotta/90 text-white px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all shadow-2xl shadow-areca-terracotta/30">
            Confirm Reservation
          </button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
