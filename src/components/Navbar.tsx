import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MapPin, Instagram, Facebook, Sun, Moon } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Navbar({ isDarkMode, setIsDarkMode }: { isDarkMode: boolean, setIsDarkMode: (v: boolean) => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4',
        isScrolled ? 'glass py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col items-start group">
          <span className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-areca-gold group-hover:text-areca-terracotta transition-colors">
            ARECA
          </span>
          <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase font-sans text-areca-beige/70 -mt-1">
            Café & Restaurant
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium uppercase tracking-widest transition-colors relative group",
                isDarkMode ? "text-areca-beige/80 hover:text-areca-gold" : "text-areca-dark/80 hover:text-areca-terracotta"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full",
                isDarkMode ? "bg-areca-gold" : "bg-areca-terracotta"
              )}></span>
            </a>
          ))}
          
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={cn(
              "p-2 rounded-full transition-colors",
              isDarkMode ? "hover:bg-areca-beige/10 text-areca-gold" : "hover:bg-areca-dark/10 text-areca-terracotta"
            )}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="bg-areca-terracotta hover:bg-areca-terracotta/90 text-white px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-areca-terracotta/20">
            Book Table
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-areca-beige p-2 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-areca-dark border-t border-areca-beige/10 p-6 md:hidden flex flex-col space-y-6 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-serif tracking-wide text-areca-beige/90 hover:text-areca-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-areca-terracotta text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest w-full">
              Book Table
            </button>
            <div className="flex justify-between items-center pt-4 border-t border-areca-beige/5">
              <div className="flex space-x-6">
                <Instagram className="text-areca-gold cursor-pointer" size={20} />
                <Facebook className="text-areca-gold cursor-pointer" size={20} />
                <Phone className="text-areca-gold cursor-pointer" size={20} />
              </div>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={cn(
                  "p-2 rounded-full",
                  isDarkMode ? "bg-areca-beige/5 text-areca-gold" : "bg-areca-dark/5 text-areca-terracotta"
                )}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
