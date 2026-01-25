import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';

export function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="hover-lift overflow-hidden" data-testid={`product-card-${product.id}`}>
      <div className="aspect-square overflow-hidden bg-sage-green/10">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          data-testid="product-image"
        />
      </div>
      <CardContent className="p-4">
        {product.category && (
          <p className="text-xs font-medium text-forest-green mb-1" data-testid="product-category">
            {product.category}
          </p>
        )}
        <h3 className="font-heading font-semibold text-lg mb-2" data-testid="product-name">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2" data-testid="product-description">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-2xl font-heading font-bold text-forest-green" data-testid="product-price">
            R{product.price.toFixed(2)}
          </p>
          {product.stock > 0 ? (
            <p className="text-xs text-gray-500" data-testid="product-stock">
              {product.stock} in stock
            </p>
          ) : (
            <p className="text-xs text-red-500" data-testid="product-out-of-stock">Out of stock</p>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Link to={`/products/${product.id}`} className="flex-1">
          <Button variant="outline" className="w-full" data-testid="view-details-button">
            View Details
          </Button>
        </Link>
        <Button
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
          className="flex-1 bg-forest-green hover:bg-forest-green/90"
          data-testid="add-to-cart-button"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
