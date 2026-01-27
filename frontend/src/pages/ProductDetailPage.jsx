import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ShoppingCart, Package, Truck } from 'lucide-react';
import { Button } from '../components/ui/button';
import toast from 'react-hot-toast';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

export function ProductDetailPage({ onAddToCart }) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API_URL}/products/${productId}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        onAddToCart(product);
      }
      toast.success(`Added ${quantity} ${product.name} to cart`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest-green mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Product not found</p>
          <Button onClick={() => navigate('/products')} data-testid="back-to-products-button">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sage-green/5 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/products')} 
          className="mb-6"
          data-testid="back-button"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
        </Button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-12">
            <div className="aspect-square rounded-xl overflow-hidden bg-sage-green/10" data-testid="product-image-container">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="product-detail-image"
              />
            </div>

            <div className="flex flex-col justify-center">
              {product.category && (
                <p className="text-sm font-medium text-forest-green mb-2" data-testid="product-detail-category">
                  {product.category}
                </p>
              )}
              <h1 className="text-3xl sm:text-4xl font-heading font-bold mb-4" data-testid="product-detail-name">
                {product.name}
              </h1>
              <p className="text-4xl font-heading font-bold text-forest-green mb-6" data-testid="product-detail-price">
                R{product.price.toFixed(2)}
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed" data-testid="product-detail-description">
                {product.description}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-2 text-sm">
                  <Package className="h-5 w-5 text-forest-green" />
                  <span data-testid="product-detail-stock">
                    {product.stock > 0 ? (
                      <span className="text-forest-green font-medium">{product.stock} in stock</span>
                    ) : (
                      <span className="text-red-500 font-medium">Out of stock</span>
                    )}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Truck className="h-5 w-5 text-forest-green" />
                  <span>We deliver for free within 10KM radius. Fast, Reliable and Same Day service.</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <label className="font-medium">Quantity:</label>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    data-testid="decrease-quantity-button"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 font-mono font-medium" data-testid="quantity-display">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    disabled={quantity >= product.stock}
                    data-testid="increase-quantity-button"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 bg-forest-green hover:bg-forest-green/90 text-lg"
                  data-testid="add-to-cart-detail-button"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>

              <div className="mt-8 p-4 bg-mint-green/20 rounded-lg border border-mint-green/50">
                <p className="text-sm text-gray-700">
                  <strong>Need help?</strong> Contact us on WhatsApp for instant assistance and quotes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
