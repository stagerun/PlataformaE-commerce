import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useQuery } from 'react-query';
import { productsAPI } from '../../services/api';

function SearchBar({ onClose, className = '' }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const resultsRef = useRef(null);

  const { data: searchResults, isLoading } = useQuery(
    ['search', query],
    () => productsAPI.searchProducts(query),
    {
      enabled: query.length >= 2,
      staleTime: 30000, // 30 segundos
    }
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target) &&
        resultsRef.current &&
        !resultsRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?q=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
      setQuery('');
      onClose?.();
    }
  };

  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
    setIsOpen(false);
    setQuery('');
    onClose?.();
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={searchRef}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(e.target.value.length >= 2);
            }}
            onFocus={() => query.length >= 2 && setIsOpen(true)}
            placeholder="Buscar produtos..."
            className="w-full pl-10 pr-10 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400 hover:text-secondary-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {/* Search Results Dropdown */}
      {isOpen && query.length >= 2 && (
        <div
          ref={resultsRef}
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-secondary-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
        >
          {isLoading ? (
            <div className="p-4 text-center">
              <div className="loading-spinner h-6 w-6 mx-auto"></div>
              <p className="text-sm text-secondary-500 mt-2">Buscando...</p>
            </div>
          ) : searchResults?.data?.products?.length > 0 ? (
            <div className="py-2">
              {searchResults.data.products.slice(0, 8).map((product) => (
                <button
                  key={product._id}
                  onClick={() => handleProductClick(product._id)}
                  className="w-full px-4 py-3 text-left hover:bg-secondary-50 transition-colors flex items-center space-x-3"
                >
                  <img
                    src={product.images?.[0]?.url || '/placeholder-product.jpg'}
                    alt={product.name}
                    className="h-12 w-12 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-secondary-900 truncate">
                      {product.name}
                    </p>
                    <p className="text-sm text-secondary-500">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                </button>
              ))}
              <div className="border-t border-secondary-200 px-4 py-2">
                <button
                  onClick={() => {
                    navigate(`/products?q=${encodeURIComponent(query)}`);
                    setIsOpen(false);
                    setQuery('');
                    onClose?.();
                  }}
                  className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Ver todos os resultados para "{query}"
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 text-center text-secondary-500">
              <p className="text-sm">Nenhum produto encontrado</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
