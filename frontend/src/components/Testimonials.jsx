import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Thabo Mokoena',
      location: 'Roodepoort',
      rating: 5,
      text: 'Excellent service! Fast delivery and the team was very professional. I always order my gas from Glory Gas now.',
      avatar: 'TM'
    },
    {
      name: 'Sarah Van Der Merwe',
      location: 'Discovery',
      rating: 5,
      text: 'Quick and easy ordering process. The delivery was on time and the prices are competitive. Highly recommend!',
      avatar: 'SV'
    },
    {
      name: 'John Ndlovu',
      location: 'Roodepoort CBD',
      rating: 5,
      text: 'Professional installation service. The technicians were knowledgeable and completed the job perfectly.',
      avatar: 'JN'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trusted by hundreds of satisfied customers in Roodepoort and surrounding areas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-lift" data-testid={`testimonial-${index}`}>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-forest-green text-white flex items-center justify-center font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gas-orange text-gas-orange" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
