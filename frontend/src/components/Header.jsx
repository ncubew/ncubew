import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Flame } from 'lucide-react';
import { Button } from './ui/button';

export function Header({ cartItemsCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 hover-lift" data-testid="logo-link">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-forest-green to-sage-green rounded-lg blur-sm opacity-60"></div>
              <div className="relative bg-gradient-to-br from-forest-green to-dark-teal rounded-lg p-2.5 shadow-lg">
                <Flame className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-forest-green to-dark-teal">
                Glory Gas
              </span>
              <span className="text-xs font-body text-gray-600 tracking-wide -mt-1">& ACCESSORIES</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            <Link to="/">
              <Button variant="ghost" data-testid="nav-home">Home</Button>
            </Link>
            <Link to="/products">
              <Button variant="ghost" data-testid="nav-products">Products</Button>
            </Link>
            <Link to="/services">
              <Button variant="ghost" data-testid="nav-services">Services</Button>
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
              <Link to="/products" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Products</Button>
              </Link>
              <Link to="/services" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Services</Button>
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
