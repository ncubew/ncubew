import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-sage-green/5 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-8" data-testid="about-page-title">
            About Glory Gas & Accessories
          </h1>

          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-heading font-bold text-forest-green mb-4">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Glory Gas & Accessories has been serving the Roodepoort community with quality LPG gas cylinders 
                and related products. We pride ourselves on reliability, safety, and excellent customer service.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you need gas cylinders for your home, business, or special event, we've got you covered. 
                Our extensive range includes gas cylinders from 9KG to 48KG, stoves, heaters, firewood, charcoal, 
                and all the accessories you need.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-heading font-bold text-forest-green mb-4">Our Services</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Gas cylinder refills and exchanges
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    We deliver for free within 10KM radius. Fast, Reliable and Same Day service.
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Wide range of stoves and heaters
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Quality firewood and charcoal
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Replacement parts and accessories
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-heading font-bold text-forest-green mb-4">Why Choose Us</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Certified and safe gas cylinders
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Competitive pricing
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Fast and reliable delivery
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Friendly customer service
                  </li>
                  <li className="flex items-start">
                    <span className="text-forest-green mr-2">✓</span>
                    Easy online ordering
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-heading font-bold text-forest-green mb-6">Visit Us</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-forest-green mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-gray-600">2 Golf Club Terrace, Discovery, Roodepoort, Johannesburg</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-forest-green mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-gray-600">Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Saturday: 8:00 AM - 4:00 PM</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
