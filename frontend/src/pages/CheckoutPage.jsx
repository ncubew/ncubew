import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MapPin, CreditCard, Phone, Banknote, Wallet } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import toast from 'react-hot-toast';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

export function CheckoutPage({ cart, onClearCart }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [deliveryValid, setDeliveryValid] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    street: '',
    city: 'Roodepoort',
    postal_code: '',
    latitude: null,
    longitude: null
  });
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCardChange = (e) => {
    let value = e.target.value.replace(/\s/g, '');
    
    if (e.target.name === 'cardNumber') {
      value = value.replace(/\D/g, '').slice(0, 16);
      value = value.match(/.{1,4}/g)?.join(' ') || value;
    } else if (e.target.name === 'expiryDate') {
      value = value.replace(/\D/g, '').slice(0, 4);
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2);
      }
    } else if (e.target.name === 'cvv') {
      value = value.replace(/\D/g, '').slice(0, 3);
    }
    
    setCardDetails({
      ...cardDetails,
      [e.target.name]: value
    });
  };

  const validateDeliveryAddress = async () => {
    if (!formData.street || !formData.city) {
      toast.error('Please enter your complete address');
      return;
    }

    setLoading(true);
    try {
      const geocodeUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(formData.street + ', ' + formData.city + ', Roodepoort, South Africa')}`;
      const geoResponse = await axios.get(geocodeUrl);

      if (geoResponse.data && geoResponse.data.length > 0) {
        const lat = parseFloat(geoResponse.data[0].lat);
        const lon = parseFloat(geoResponse.data[0].lon);

        const validationResponse = await axios.post(`${API_URL}/validate-delivery`, {
          latitude: lat,
          longitude: lon
        });

        setFormData({
          ...formData,
          latitude: lat,
          longitude: lon
        });

        if (validationResponse.data.is_valid) {
          setDeliveryValid(true);
          toast.success(`Delivery available! Distance: ${validationResponse.data.distance_km}km`);
        } else {
          setDeliveryValid(false);
          toast.error(`Address is ${validationResponse.data.distance_km}km away. We only deliver within 10km.`);
        }
      } else {
        toast.error('Could not find the address. Please check and try again.');
      }
    } catch (error) {
      console.error('Error validating address:', error);
      toast.error('Failed to validate delivery address');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!deliveryValid) {
      toast.error('Please validate your delivery address first');
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (paymentMethod === 'yoco' && (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardholderName)) {
      toast.error('Please enter complete card details');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        items: cart.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        delivery_address: {
          street: formData.street,
          city: formData.city,
          postal_code: formData.postal_code,
          latitude: formData.latitude,
          longitude: formData.longitude
        }
      };

      const orderResponse = await axios.post(`${API_URL}/orders`, orderData);
      const orderId = orderResponse.data.id;

      if (paymentMethod === 'yoco') {
        // Process Yoco payment
        // Note: In production, you would use Yoco's SDK to tokenize the card
        // For now, we'll simulate the payment flow
        toast.loading('Processing payment...', { id: 'payment' });
        
        // Simulate payment processing (in production, use Yoco SDK)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock payment token (in production, get this from Yoco SDK)
        const mockToken = 'tok_' + Math.random().toString(36).substr(2, 9);
        
        try {
          const paymentResponse = await axios.post(`${API_URL}/payments/process`, {
            token: mockToken,
            order_id: orderId,
            amount: Math.round(total * 100), // Convert to cents
            customer_email: formData.email,
            customer_name: formData.name
          });

          toast.success('Payment successful!', { id: 'payment' });
          onClearCart();
          navigate(`/order-confirmation/${orderId}`);
        } catch (paymentError) {
          toast.error('Payment failed. Please try again or use Cash on Delivery.', { id: 'payment' });
          console.error('Payment error:', paymentError);
        }
      } else {
        // Cash on Delivery
        toast.success('Order placed successfully! Pay on delivery.');
        onClearCart();
        navigate(`/order-confirmation/${orderId}`);
      }
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error(error.response?.data?.detail || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-sage-green/5 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-8" data-testid="checkout-page-title">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="mr-2 h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      data-testid="customer-name-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      data-testid="customer-email-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+27 11 123 4567"
                      required
                      data-testid="customer-phone-input"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5" />
                    Delivery Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Street Address *</label>
                    <Input
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      placeholder="123 Main Street"
                      required
                      data-testid="delivery-street-input"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">City *</label>
                      <Input
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        data-testid="delivery-city-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Postal Code</label>
                      <Input
                        name="postal_code"
                        value={formData.postal_code}
                        onChange={handleInputChange}
                        placeholder="1725"
                        data-testid="delivery-postal-input"
                      />
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={validateDeliveryAddress}
                    disabled={loading || !formData.street || !formData.city}
                    variant="outline"
                    className="w-full"
                    data-testid="validate-address-button"
                  >
                    {loading ? 'Validating...' : 'Validate Delivery Address'}
                  </Button>
                  {deliveryValid !== null && (
                    <div className={`p-4 rounded-lg ${deliveryValid ? 'bg-mint-green/20 border border-mint-green' : 'bg-red-50 border border-red-200'}`}>
                      <p className={`text-sm ${deliveryValid ? 'text-green-700' : 'text-red-700'}`}>
                        {deliveryValid 
                          ? '✓ Delivery available for your address!' 
                          : '✗ Sorry, this address is outside our delivery radius.'}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wallet className="mr-2 h-5 w-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="cash" data-testid="payment-tab-cash">
                        <Banknote className="h-4 w-4 mr-2" />
                        Cash on Delivery
                      </TabsTrigger>
                      <TabsTrigger value="yoco" data-testid="payment-tab-yoco">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Card Payment
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="cash" className="mt-4">
                      <div className="p-4 bg-sage-green/10 rounded-lg">
                        <p className="text-sm text-gray-700 mb-2">
                          <strong>Pay with Cash on Delivery</strong>
                        </p>
                        <p className="text-sm text-gray-600">
                          Pay with cash or card when your order is delivered. We'll contact you to confirm your order and delivery time.
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="yoco" className="mt-4">
                      <div className="space-y-4">
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-xs text-blue-800">
                            <strong>Secure Payment:</strong> Powered by Yoco - Your card details are encrypted and secure
                          </p>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium mb-1">Cardholder Name *</label>
                          <Input
                            name="cardholderName"
                            value={cardDetails.cardholderName}
                            onChange={handleCardChange}
                            placeholder="John Doe"
                            data-testid="cardholder-name-input"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium mb-1">Card Number *</label>
                          <Input
                            name="cardNumber"
                            value={cardDetails.cardNumber}
                            onChange={handleCardChange}
                            placeholder="1234 5678 9012 3456"
                            maxLength="19"
                            data-testid="card-number-input"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">Expiry Date *</label>
                            <Input
                              name="expiryDate"
                              value={cardDetails.expiryDate}
                              onChange={handleCardChange}
                              placeholder="MM/YY"
                              maxLength="5"
                              data-testid="expiry-date-input"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">CVV *</label>
                            <Input
                              name="cvv"
                              value={cardDetails.cvv}
                              onChange={handleCardChange}
                              placeholder="123"
                              maxLength="3"
                              type="password"
                              data-testid="cvv-input"
                            />
                          </div>
                        </div>

                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                          <p className="text-xs text-amber-800">
                            <strong>Note:</strong> Yoco test mode is active. Use test card: 4242 4242 4242 4242, any future expiry, any CVV
                          </p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <Button
                type="submit"
                disabled={loading || !deliveryValid}
                className="w-full bg-forest-green hover:bg-forest-green/90"
                size="lg"
                data-testid="place-order-button"
              >
                {loading ? 'Processing...' : paymentMethod === 'yoco' ? `Pay R${total.toFixed(2)}` : 'Place Order'}
              </Button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm" data-testid={`summary-item-${item.id}`}>
                      <span className="text-gray-600">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium">R{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">R{total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Delivery</span>
                      <span className="font-medium text-forest-green">Free</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="font-heading font-bold text-lg">Total</span>
                      <span className="font-heading font-bold text-2xl text-forest-green" data-testid="checkout-total">
                        R{total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
