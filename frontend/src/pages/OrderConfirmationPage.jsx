import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, Package, Truck, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { format } from 'date-fns';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

export function OrderConfirmationPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API_URL}/orders/${orderId}`);
      setOrder(response.data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest-green mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Order not found</p>
          <Link to="/products">
            <Button className="bg-forest-green hover:bg-forest-green/90">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sage-green/5 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mint-green mb-4">
              <CheckCircle className="h-8 w-8 text-forest-green" />
            </div>
            <h1 className="text-3xl font-heading font-bold text-forest-green mb-2" data-testid="order-confirmation-title">
              Order Confirmed!
            </h1>
            <p className="text-gray-600">Thank you for your order. We'll contact you shortly to confirm delivery.</p>
          </div>

          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Order ID</p>
                  <p className="font-mono font-bold" data-testid="order-id">{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Order Date</p>
                  <p className="font-medium">{format(new Date(order.created_at), 'MMM dd, yyyy')}</p>
                </div>
              </div>

              <div className="border-t pt-6 mb-6">
                <h3 className="font-heading font-bold text-lg mb-4">Order Items</h3>
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between" data-testid={`order-item-${index}`}>
                      <span className="text-gray-600">{item.product_id} × {item.quantity}</span>
                      <span className="font-medium">R{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-heading font-bold">
                  <span>Total</span>
                  <span className="text-forest-green" data-testid="order-total">R{order.total_amount.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardContent className="p-6">
              <h3 className="font-heading font-bold text-lg mb-4 flex items-center">
                <Truck className="mr-2 h-5 w-5 text-forest-green" />
                Delivery Information
              </h3>
              <div className="space-y-2 text-gray-600">
                <p><strong>Name:</strong> {order.customer_name}</p>
                <p><strong>Phone:</strong> {order.customer_phone}</p>
                <p><strong>Email:</strong> {order.customer_email}</p>
                <div className="flex items-start space-x-2 mt-4">
                  <MapPin className="h-4 w-4 text-forest-green mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Delivery Address:</p>
                    <p className="text-sm">
                      {order.delivery_address.street}, {order.delivery_address.city}
                      {order.delivery_address.postal_code && `, ${order.delivery_address.postal_code}`}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-mint-green/20 border-mint-green/50">
            <CardContent className="p-6">
              <h3 className="font-heading font-bold text-lg mb-2 flex items-center">
                <Package className="mr-2 h-5 w-5 text-forest-green" />
                What's Next?
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• We'll contact you shortly to confirm your order and delivery time</li>
                <li>• We deliver for free within our 10KM radius. Fast, Reliable and Same Day service!</li>
                <li>• Payment on delivery (cash or card accepted)</li>
                <li>• Track your order status by contacting us on WhatsApp</li>
              </ul>
            </CardContent>
          </Card>

          <div className="flex gap-4 mt-8">
            <Link to="/products" className="flex-1">
              <Button className="w-full bg-forest-green hover:bg-forest-green/90" data-testid="continue-shopping-confirmation-button">
                Continue Shopping
              </Button>
            </Link>
            <a href="https://wa.me/27783651028" target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button variant="outline" className="w-full" data-testid="contact-whatsapp-confirmation-button">
                Contact Us on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
