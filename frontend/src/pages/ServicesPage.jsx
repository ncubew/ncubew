import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Wrench, FileCheck, Shield, Package, Phone } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function ServicesPage() {
  const services = [
    {
      icon: Flame,
      title: 'Gas Refills & Exchanges',
      description: 'Quick and convenient gas cylinder refills and exchanges for all sizes (9KG, 12KG, 14KG, 19KG, 48KG). Same-day delivery available within 10KM radius.',
      features: [
        'Fast turnaround time',
        'All cylinder sizes available',
        'Quality certified gas',
        'Free delivery within 10KM'
      ]
    },
    {
      icon: Wrench,
      title: 'Installations & Inspections',
      description: 'Professional LPG gas system installations for residential and commercial properties. Our certified technicians ensure safe and compliant installations.',
      features: [
        'Qualified installers',
        'Residential & commercial',
        'Safety compliance guaranteed',
        'Hob and stove installations'
      ]
    },
    {
      icon: FileCheck,
      title: 'Certificate of Compliance (COC)',
      description: 'Get your gas installation COC certificate for property sales or rental compliance. Required for all gas installations in South Africa.',
      features: [
        'SAQCC Gas registered',
        'Quick turnaround',
        'Property sale requirements',
        'Rental compliance'
      ]
    },
    {
      icon: Shield,
      title: 'Gas System Repairs',
      description: 'Expert leak detection, fault finding, and repair services for gas systems. Available for both domestic and commercial installations.',
      features: [
        'Leak repairs',
        'Fault diagnostics',
        'Emergency call-outs',
        'Preventive maintenance'
      ]
    },
    {
      icon: Package,
      title: 'Accessories & Parts',
      description: 'Wide range of quality gas accessories, regulators, hoses, and replacement parts for all your gas appliances.',
      features: [
        'Regulators & hoses',
        'Connectors & fittings',
        'Burner parts',
        'Safety valves'
      ]
    }
  ];

  return (
    <div className=\"min-h-screen bg-sage-green/5 py-8\">
      <div className=\"container mx-auto px-4 sm:px-6 lg:px-8\">
        <div className=\"max-w-4xl mx-auto mb-12 text-center\">
          <h1 className=\"text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-4\" data-testid=\"services-page-title\">
            Our Services
          </h1>
          <p className=\"text-lg text-gray-600\">
            Quality service you can depend on. We are committed to exceptional personal customer care and service excellence.
          </p>
        </div>

        <div className=\"grid grid-cols-1 md:grid-cols-2 gap-8 mb-12\">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className=\"hover-lift\" data-testid={`service-card-${index}`}>
                <CardContent className=\"p-6\">
                  <div className=\"flex items-start space-x-4 mb-4\">
                    <div className=\"bg-forest-green/10 rounded-lg p-3\">
                      <Icon className=\"h-8 w-8 text-forest-green\" />
                    </div>
                    <div className=\"flex-1\">
                      <h3 className=\"text-xl font-heading font-bold text-forest-green mb-2\">
                        {service.title}
                      </h3>
                      <p className=\"text-gray-600 mb-4\">
                        {service.description}
                      </p>
                      <ul className=\"space-y-2\">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className=\"flex items-center text-sm text-gray-600\">
                            <span className=\"text-forest-green mr-2\">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className=\"bg-gradient-to-r from-forest-green to-dark-teal text-white mb-8\">
          <CardContent className=\"p-8 md:p-12 text-center\">
            <h2 className=\"text-2xl sm:text-3xl font-heading font-bold mb-4\">
              Need Professional Gas Services?
            </h2>
            <p className=\"text-lg mb-6 text-white/90\">
              Our qualified and certified technicians are ready to help with installations, repairs, and compliance certificates.
            </p>
            <div className=\"flex flex-col sm:flex-row gap-4 justify-center\">
              <Link to=\"/contact\">
                <Button size=\"lg\" className=\"bg-white text-forest-green hover:bg-white/90 font-semibold\" data-testid=\"contact-services-button\">
                  Request Service Quote
                </Button>
              </Link>
              <a href=\"https://wa.me/27111234567\" target=\"_blank\" rel=\"noopener noreferrer\">
                <Button size=\"lg\" variant=\"outline\" className=\"bg-transparent border-white text-white hover:bg-white/10\" data-testid=\"whatsapp-services-button\">
                  <Phone className=\"mr-2 h-5 w-5\" /> Call Us Now
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>

        <div className=\"grid grid-cols-1 md:grid-cols-3 gap-6\">
          <Card>
            <CardContent className=\"p-6 text-center\">
              <div className=\"text-4xl font-bold text-forest-green mb-2\">100%</div>
              <p className=\"text-sm text-gray-600\">Qualified Installers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className=\"p-6 text-center\">
              <div className=\"text-4xl font-bold text-forest-green mb-2\">100%</div>
              <p className=\"text-sm text-gray-600\">Quality Guarantee</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className=\"p-6 text-center\">
              <div className=\"text-4xl font-bold text-forest-green mb-2\">100%</div>
              <p className=\"text-sm text-gray-600\">Customer Satisfaction</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
