import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Flame, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-dark-teal text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_glory-energy/artifacts/4uejbexa_GLORYGASS2.png" 
                alt="Glory Gas & Accessories" 
                className="h-10 w-auto brightness-0 invert"
              />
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
              <li><Link to="/services" className="hover:text-mint-green transition-colors">Services</Link></li>
              <li><Link to="/regulations" className="hover:text-mint-green transition-colors">Gas Regulations</Link></li>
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
                <span>+27 78 365 1028</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>orders@glorygas.co.za</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Delivery Area</h3>
            <p className="text-sm text-white/80 mb-4">
              We deliver for free within a 10KM radius from our premises. Fast, Reliable and Same Day service.
            </p>
            <a 
              href="https://wa.me/27783651028" 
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
