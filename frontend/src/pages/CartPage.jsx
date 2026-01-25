import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export function CartPage({ cart, onUpdateQuantity, onRemoveFromCart, onClearCart }) {
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-sage-green/5 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20" data-testid="empty-cart">
            <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-heading font-bold text-gray-700 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some products to get started</p>
            <Button 
              onClick={() => navigate('/products')} 
              className="bg-forest-green hover:bg-forest-green/90"
              data-testid="continue-shopping-empty-button"
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sage-green/5 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green" data-testid="cart-page-title">
            Shopping Cart
          </h1>
          <Button 
            variant="ghost" 
            onClick={onClearCart} 
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
            data-testid="clear-cart-button"
          >
            Clear Cart
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.id} data-testid={`cart-item-${item.id}`}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-sage-green/10 flex-shrink-0">
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        data-testid="cart-item-image"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-heading font-semibold" data-testid="cart-item-name">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.category}</p>
                        </div>
                        <button
                          onClick={() => onRemoveFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 p-2"
                          data-testid={`remove-item-${item.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border rounded-lg">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="px-3 py-1 hover:bg-gray-100 transition-colors"
                            data-testid={`decrease-quantity-${item.id}`}
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="px-4 py-1 font-mono font-medium" data-testid={`quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="px-3 py-1 hover:bg-gray-100 transition-colors"
                            data-testid={`increase-quantity-${item.id}`}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xl font-heading font-bold text-forest-green" data-testid={`item-total-${item.id}`}>
                          R{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h2 className="text-xl font-heading font-bold mb-4">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium" data-testid="cart-subtotal">R{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery</span>
                    <span className="font-medium text-forest-green">Free</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span className="font-heading font-bold text-lg">Total</span>
                      <span className="font-heading font-bold text-2xl text-forest-green" data-testid="cart-total">
                        R{total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={() => navigate('/checkout')} 
                  className="w-full bg-forest-green hover:bg-forest-green/90 mb-4" 
                  size="lg"
                  data-testid="proceed-to-checkout-button"
                >
                  Proceed to Checkout
                </Button>
                <Button 
                  onClick={() => navigate('/products')} 
                  variant="outline" 
                  className="w-full"
                  data-testid="continue-shopping-button"
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
