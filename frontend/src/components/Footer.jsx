import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Flame, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-dark-teal text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-mint-green to-sage-green rounded-lg blur-sm opacity-60"></div>
                <div className="relative bg-gradient-to-br from-sage-green to-mint-green rounded-lg p-2.5 shadow-lg">
                  <Flame className="h-6 w-6 text-dark-teal" />
                </div>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-heading font-extrabold text-white">Glory Gas</span>
                <span className="text-xs font-body text-white/70 tracking-wide -mt-1">& ACCESSORIES</span>
              </div>
            </div>
            <p className="text-sm text-white/80">
              Your trusted partner for LPG gas cylinders and accessories in Roodepoort.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-mint-green transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-mint-green transition-colors">Products</Link></li>
              <li><Link to="/about" className="hover:text-mint-green transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-mint-green transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>2 Golf Club Terrace, Discovery, Roodepoort, Johannesburg</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+27 11 123 4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@glorygas.co.za</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Delivery Area</h3>
            <p className="text-sm text-white/80 mb-4">
              We deliver within a 10KM radius from our premises. Fast and reliable service!
            </p>
            <a 
              href="https://wa.me/27111234567" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-forest-green hover:bg-forest-green/90 text-white px-4 py-2 rounded-lg transition-colors"
              data-testid="whatsapp-button"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="text-sm font-medium">Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Glory Gas & Accessories. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
