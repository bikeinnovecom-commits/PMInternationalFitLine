import { useState } from 'react';
import { useNavigate, useLocation } from '@tanstack/react-router';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount] = useState(0);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-grey-mid shadow-xs">
      {/* Top bar */}
      <div className="bg-brand-dark text-white text-xs py-1.5 text-center tracking-wide font-medium">
        FREE SHIPPING ON ORDERS OVER €50 · QUALITY CERTIFIED · MADE IN GERMANY
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => navigate({ to: '/' })}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <img
              src="/assets/generated/logo.dim_200x60.png"
              alt="FitLine Logo"
              className="h-10 w-auto object-contain"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate({ to: link.path as '/' | '/products' })}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors duration-150 pb-0.5 border-b-2 ${
                  isActive(link.path)
                    ? 'text-brand-red border-brand-red'
                    : 'text-brand-charcoal border-transparent hover:text-brand-red hover:border-brand-red'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-3">
            <button className="p-2 text-brand-charcoal hover:text-brand-red transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="p-2 text-brand-charcoal hover:text-brand-red transition-colors" aria-label="Account">
              <User size={20} />
            </button>
            <button className="relative p-2 text-brand-charcoal hover:text-brand-red transition-colors" aria-label="Cart">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-brand-charcoal hover:text-brand-red transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-brand-grey-mid">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  navigate({ to: link.path as '/' | '/products' });
                  setMobileOpen(false);
                }}
                className={`text-left py-2.5 px-3 text-sm font-semibold uppercase tracking-wide rounded transition-colors ${
                  isActive(link.path)
                    ? 'text-brand-red bg-brand-grey'
                    : 'text-brand-charcoal hover:text-brand-red hover:bg-brand-grey'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
