import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-areca-dark border-t border-areca-beige/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex flex-col items-start">
            <span className="text-3xl font-serif font-bold tracking-tighter text-areca-gold">ARECA</span>
            <span className="text-xs tracking-[0.3em] uppercase font-sans text-areca-beige/70 -mt-1">Café & Restaurant</span>
          </div>
          <p className="text-areca-beige/50 text-sm leading-relaxed font-light">
            Bringing you the finest culinary experience in Gulistan-e-Johar. 
            Where every meal is a celebration of flavor and ambiance.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-areca-beige/10 flex items-center justify-center hover:bg-areca-gold hover:text-areca-dark transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-areca-beige/10 flex items-center justify-center hover:bg-areca-gold hover:text-areca-dark transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-areca-beige/10 flex items-center justify-center hover:bg-areca-gold hover:text-areca-dark transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-areca-beige font-serif font-bold text-xl">Quick Links</h4>
          <ul className="space-y-4 text-sm text-areca-beige/50">
            <li><a href="#" className="hover:text-areca-gold transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-areca-gold transition-colors">About Us</a></li>
            <li><a href="#menu" className="hover:text-areca-gold transition-colors">Our Menu</a></li>
            <li><a href="#" className="hover:text-areca-gold transition-colors">Reservations</a></li>
            <li><a href="#" className="hover:text-areca-gold transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-areca-beige font-serif font-bold text-xl">Contact Us</h4>
          <ul className="space-y-4 text-sm text-areca-beige/50">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-areca-gold shrink-0" />
              <span>Plot No. B-54, 13F, KDA Scheme 36, Block 1, Gulistan-e-Johar, Karachi</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-areca-gold shrink-0" />
              <span>+92 300 1234567</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-areca-gold shrink-0" />
              <span>hello@arecacafe.com</span>
            </li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div className="space-y-6">
          <h4 className="text-areca-beige font-serif font-bold text-xl">Opening Hours</h4>
          <ul className="space-y-4 text-sm text-areca-beige/50">
            <li className="flex justify-between">
              <span>Monday - Thursday</span>
              <span className="text-areca-gold">4:00 PM - 1:00 AM</span>
            </li>
            <li className="flex justify-between">
              <span>Friday - Sunday</span>
              <span className="text-areca-gold">4:00 PM - 2:00 AM</span>
            </li>
            <li className="pt-4 border-t border-areca-beige/5">
              <p className="text-xs italic">Perfect for late-night sheesha sessions and family dinners.</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-areca-beige/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.2em] text-areca-beige/30">
        <p>© 2026 Areca Café & Restaurant. All Rights Reserved.</p>
        <p>Designed with ❤️ for Karachi</p>
      </div>
    </footer>
  );
}
