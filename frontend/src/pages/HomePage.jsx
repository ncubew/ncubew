import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Clock, Phone, Target, Users, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { HeroCarousel } from '../components/HeroCarousel';
import { Testimonials } from '../components/Testimonials';

export function HomePage({ featuredProducts, onAddToCart }) {
  const navigate = useNavigate();

  const heroSlides = [
    {
      title: 'For All Your Bottled Gas Product & Service Requirements',
      description: 'Heating, Cooking, Camping, Lighting, Geysers, Generators - Quality guaranteed and compliant with industry standards',
      image: 'https://images.pexels.com/photos/5082870/pexels-photo-5082870.jpeg?auto=compress&cs=tinysrgb&w=1920',
      buttons: [
        { text: 'Order Gas Now', primary: true, onClick: () => navigate('/products') },
        { text: 'Contact Us', primary: false, onClick: () => navigate('/contact') }
      ]
    },
    {
      title: 'Reliable & Trusted Gas Supplier',
      description: 'We deliver for free within a 10KM radius from our premises. Fast, Reliable and Same Day service.',
      image: 'https://images.pexels.com/photos/6937450/pexels-photo-6937450.jpeg?auto=compress&cs=tinysrgb&w=1920',
      buttons: [
        { text: 'View Products', primary: true, onClick: () => navigate('/products') }
      ]
    },
    {
      title: 'Professional Installation & Certification',
      description: 'Get your gas system installed by certified technicians. COC certificates available for property compliance.',
      image: 'https://images.unsplash.com/photo-1607324772107-8ad6740ca195?w=1920&q=80',
      buttons: [
        { text: 'View Services', primary: true, onClick: () => navigate('/services') }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <HeroCarousel slides={heroSlides} />

      <section className="py-16 bg-sage-green/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover-lift bg-white" data-testid="feature-delivery">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-forest-green mb-4">
                  <Truck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-2">Same Day Delivery</h3>
                <p className="text-gray-600">We deliver for free within a 10KM radius from our premises. Fast, Reliable and Same Day service.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift bg-white" data-testid="feature-quality">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-forest-green mb-4">
                  <ShieldCheck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-2">Certified & Accredited</h3>
                <p className="text-gray-600">Compliant with all certification requirements and regulations</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift bg-white" data-testid="feature-support">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-forest-green mb-4">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-2">Quick Service</h3>
                <p className="text-gray-600">Efficient order process with fast turnaround time</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-6">
                Welcome to Glory Gas & Accessories
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Reliable and trusted LPG Gas Supplier for all your bottled gas product and service requirements. 
                We are located in Roodepoort, Johannesburg, providing commercial and residential customers with gas 
                refilling and exchange services, including installations, repairs, and COC certificates.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We offer direct delivery to your premises with a fast and reliable service. We pride ourselves on 
                personal customer care and service excellence. Glory Gas refills and exchanges gas cylinders from 
                9kg to 48kg capacity.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">Quality guaranteed and industry compliant</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">Free delivery within 10KM radius</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">Professional installation services</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">COC certificates available</span>
                </div>
              </div>
              <Link to="/about">
                <Button size="lg" className="bg-forest-green hover:bg-forest-green/90">
                  Learn More About Us <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://customer-assets.emergentagent.com/job_glory-energy/artifacts/qm3a22w4_19kg%20cylinder.png"
                alt="Glory Gas Cylinder"
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sage-green/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our mission is to provide efficient and cost-effective access to a reliable source of clean energy. 
              We are committed to positively impacting our environment and making a difference in the daily lives 
              of all our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <Target className="h-12 w-12 text-forest-green mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold mb-2">Our Vision</h3>
                <p className="text-gray-600">To be the leading LPG supplier in Johannesburg, known for reliability and excellence</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <Users className="h-12 w-12 text-forest-green mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold mb-2">Our Values</h3>
                <p className="text-gray-600">Driven by passion, personal customer care, and service excellence</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-forest-green mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold mb-2">Our Commitment</h3>
                <p className="text-gray-600">Quality guarantee with complete customer satisfaction</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-4">
              Featured Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse our range of gas cylinders, stoves, heaters, and accessories
            </p>
          </div>

          {featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {featuredProducts.slice(0, 4).map((product) => (
                <Card key={product.id} className="hover-lift overflow-hidden" data-testid={`featured-product-${product.id}`}>
                  <div className="aspect-square overflow-hidden bg-sage-green/10">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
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
                  </CardContent>
                </Card>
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

      <section className="py-12 bg-gradient-to-br from-sage-green/20 to-mint-green/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-forest-green mb-2">100%</div>
              <p className="text-gray-700 font-medium">Qualified Installers</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-forest-green mb-2">100%</div>
              <p className="text-gray-700 font-medium">Quality Guarantee</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-forest-green mb-2">100%</div>
              <p className="text-gray-700 font-medium">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="py-16 bg-gradient-to-r from-forest-green to-dark-teal text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">
            Need Gas Delivery Today?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-white/90">
            Contact us on WhatsApp for quick orders, instant quotes, and same-day delivery
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/27783651028" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-forest-green hover:bg-white/90 font-semibold" data-testid="whatsapp-contact-button">
                <Phone className="mr-2 h-5 w-5" /> Chat on WhatsApp
              </Button>
            </a>
            <Link to="/products">
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
