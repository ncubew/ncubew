import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Flame, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

export function Header({ cartItemsCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = React.useState(false);

  const productCategories = [
    { name: 'Gas Exchange', path: '/products?category=Gas Exchange' },
    { name: 'Gas Cylinders (empty)', path: '/products?category=Gas Cylinders' },
    { name: 'Gas Heaters', path: '/products?category=Heaters' },
    { name: 'Gas Stoves', path: '/products?category=Stoves' },
    { name: 'Gas Geysers', path: '/products?category=Gas Geysers' },
    { name: 'Accessories and Parts', path: '/products?category=Accessories' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center hover-lift" data-testid="logo-link">
            <img 
              src="https://customer-assets.emergentagent.com/job_glory-energy/artifacts/4uejbexa_GLORYGASS2.png" 
              alt="Glory Gas & Accessories" 
              className="h-12 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            <Link to="/">
              <Button variant="ghost" data-testid="nav-home">Home</Button>
            </Link>
            
            <div 
              className="relative"
              onMouseEnter={() => setProductsDropdownOpen(true)}
              onMouseLeave={() => setProductsDropdownOpen(false)}
            >
              <Button 
                variant="ghost" 
                className="flex items-center"
                data-testid="nav-products"
              >
                Products <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
              
              {productsDropdownOpen && (
                <div 
                  className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                  data-testid="products-dropdown"
                >
                  {productCategories.map((category, index) => (
                    <Link
                      key={index}
                      to={category.path}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-sage-green/10 hover:text-forest-green transition-colors"
                      data-testid={`dropdown-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {category.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-200 my-2"></div>
                  <Link
                    to="/products"
                    className="block px-4 py-2 text-sm text-forest-green font-medium hover:bg-sage-green/10 transition-colors"
                    data-testid="dropdown-all-products"
                  >
                    View All Products
                  </Link>
                </div>
              )}
            </div>

            <Link to="/services">
              <Button variant="ghost" data-testid="nav-services">Services</Button>
            </Link>
            <Link to="/regulations">
              <Button variant="ghost" data-testid="nav-regulations">Gas Regulations</Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost" data-testid="nav-about">About</Button>
            </Link>
            <Link to="/contact">
              <Button variant="ghost" data-testid="nav-contact">Contact</Button>
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <Link to="/cart">
              <Button variant="outline" size="sm" className="relative" data-testid="cart-button">
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gas-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartItemsCount}
                  </span>
                )}
              </Button>
            </Link>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t" data-testid="mobile-menu">
            <nav className="flex flex-col space-y-2">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Home</Button>
              </Link>
              
              <div className="space-y-1">
                <Link to="/products" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start font-semibold">Products</Button>
                </Link>
                <div className="pl-4 space-y-1">
                  {productCategories.map((category, index) => (
                    <Link 
                      key={index}
                      to={category.path} 
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 px-4 text-sm text-gray-600 hover:text-forest-green hover:bg-sage-green/10 rounded"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link to="/services" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Services</Button>
              </Link>
              <Link to="/regulations" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Gas Regulations</Button>
              </Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">About</Button>
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Contact</Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
