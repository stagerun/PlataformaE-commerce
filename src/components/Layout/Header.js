import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, Heart } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import SearchBar from '../Search/SearchBar';
import UserMenu from '../User/UserMenu';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();

  const cartItemCount = getItemCount();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="bg-white shadow-soft sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={handleLogoClick}
              className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors"
            >
              E-commerce
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 ml-8">
            <Link
              to="/"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium px-2 py-2"
            >
              Início
            </Link>
            <Link
              to="/products"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium px-2 py-2"
            >
              Produtos
            </Link>
            <Link
              to="/categories"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium px-2 py-2"
            >
              Categorias
            </Link>
            <Link
              to="/about"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium px-2 py-2"
            >
              Sobre
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <SearchBar />
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search Button - Mobile */}
            <button
              onClick={toggleSearch}
              className="md:hidden p-2 text-secondary-600 hover:text-primary-600 transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="hidden sm:flex items-center p-2 text-secondary-600 hover:text-primary-600 transition-colors"
            >
              <Heart className="h-5 w-5" />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center p-2 text-secondary-600 hover:text-primary-600 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {isAuthenticated ? (
              <UserMenu user={user} />
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-secondary-700 hover:text-primary-600 transition-colors font-medium px-2 py-2"
                >
                  Entrar
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary btn-sm"
                >
                  Cadastrar
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-secondary-600 hover:text-primary-600 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden py-4 border-t border-secondary-200">
            <SearchBar onClose={() => setIsSearchOpen(false)} />
          </div>
        )}

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-secondary-200">
            <nav className="py-4 space-y-2">
              <Link
                to="/"
                className="block px-4 py-2 text-secondary-700 hover:text-primary-600 hover:bg-secondary-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Início
              </Link>
              <Link
                to="/products"
                className="block px-4 py-2 text-secondary-700 hover:text-primary-600 hover:bg-secondary-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Produtos
              </Link>
              <Link
                to="/categories"
                className="block px-4 py-2 text-secondary-700 hover:text-primary-600 hover:bg-secondary-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Categorias
              </Link>
              <Link
                to="/about"
                className="block px-4 py-2 text-secondary-700 hover:text-primary-600 hover:bg-secondary-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sobre
              </Link>
              {!isAuthenticated && (
                <>
                  <div className="border-t border-secondary-200 pt-4 mt-4">
                    <Link
                      to="/login"
                      className="block px-4 py-2 text-secondary-700 hover:text-primary-600 hover:bg-secondary-50 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Entrar
                    </Link>
                    <Link
                      to="/register"
                      className="block px-4 py-2 text-primary-600 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Cadastrar
                    </Link>
                  </div>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
