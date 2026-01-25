import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Clock, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';

export function HomePage({ featuredProducts, onAddToCart }) {
  return (
    <div className="min-h-screen">
      <section 
        className="relative h-[600px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/5082870/pexels-photo-5082870.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-dark-teal/90 to-forest-green/80" />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            Your Trusted LPG Gas Partner
          </h1>
          <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            Quality gas cylinders, stoves, and accessories delivered within 10KM radius in Roodepoort
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <Link to="/products">
              <Button size="lg" className="bg-white text-forest-green hover:bg-white/90 font-semibold" data-testid="shop-now-button">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="https://wa.me/27111234567" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" data-testid="contact-us-button">
                <Phone className="mr-2 h-5 w-5" /> Contact Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl hover-lift bg-sage-green/10" data-testid="feature-delivery">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-forest-green mb-4">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Within 10KM radius from our premises in Roodepoort</p>
            </div>

            <div className="text-center p-6 rounded-xl hover-lift bg-sage-green/10" data-testid="feature-quality">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-forest-green mb-4">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Quality Products</h3>
              <p className="text-gray-600">Certified LPG cylinders and genuine accessories</p>
            </div>

            <div className="text-center p-6 rounded-xl hover-lift bg-sage-green/10" data-testid="feature-support">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-forest-green mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Quick Service</h3>
              <p className="text-gray-600">Fast refills, exchanges, and same-day delivery</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sage-green/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-4">
              Popular Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse our range of gas cylinders, stoves, heaters, and more
            </p>
          </div>

          {featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {featuredProducts.slice(0, 4).map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-md hover-lift overflow-hidden" data-testid={`featured-product-${product.id}`}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-medium text-forest-green mb-1">{product.category}</p>
                    <h3 className="font-heading font-semibold mb-2">{product.name}</h3>
                    <p className="text-2xl font-heading font-bold text-forest-green mb-3">
                      R{product.price.toFixed(2)}
                    </p>
                    <Link to={`/products/${product.id}`}>
                      <Button className="w-full bg-forest-green hover:bg-forest-green/90" data-testid="view-product-button">
                        View Product
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">Loading products...</p>
          )}

          <div className="text-center">
            <Link to="/products">
              <Button size="lg" variant="outline" className="border-forest-green text-forest-green hover:bg-forest-green hover:text-white" data-testid="view-all-products-button">
                View All Products <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-forest-green text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">
            Need Gas Delivery Today?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contact us on WhatsApp for quick orders and instant quotes
          </p>
          <a href="https://wa.me/27111234567" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-white text-forest-green hover:bg-white/90 font-semibold" data-testid="whatsapp-contact-button">
              <Phone className="mr-2 h-5 w-5" /> Chat on WhatsApp
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
