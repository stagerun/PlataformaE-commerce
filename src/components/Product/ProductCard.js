import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

function ProductCard({ product }) {
  const { addItem, isInCart } = useCart();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    await addItem(product._id, 1);
  };

  const isProductInCart = isInCart(product._id);

  return (
    <div className="card card-hover group">
      <Link to={`/products/${product._id}`} className="block">
        {/* Product Image */}
        <div className="aspect-square relative overflow-hidden rounded-t-lg">
          <img
            src={product.images?.[0]?.url || '/placeholder-product.jpg'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Discount Badge */}
          {product.originalPrice && product.originalPrice > product.price && (
            <div className="absolute top-2 left-2">
              <span className="badge badge-error">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </span>
            </div>
          )}

          {/* Wishlist Button */}
          <button className="absolute top-2 right-2 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            <Heart className="h-4 w-4 text-secondary-600" />
          </button>

          {/* Stock Status */}
          {product.stock.quantity <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-semibold">Esgotado</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          {product.category && (
            <p className="text-xs text-secondary-500 mb-1">{product.category.name}</p>
          )}

          {/* Product Name */}
          <h3 className="font-semibold text-secondary-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {product.ratings.count > 0 && (
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.ratings.average)
                        ? 'text-warning-400 fill-current'
                        : 'text-secondary-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-secondary-500 ml-1">
                ({product.ratings.count})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-secondary-900">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-secondary-500 line-through">
                  R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock.quantity <= 0 || isProductInCart}
            className={`w-full btn ${
              isProductInCart
                ? 'btn-secondary'
                : product.stock.quantity <= 0
                ? 'btn-secondary'
                : 'btn-primary'
            }`}
          >
            {isProductInCart ? (
              <>
                <ShoppingCart className="h-4 w-4 mr-2" />
                No Carrinho
              </>
            ) : product.stock.quantity <= 0 ? (
              'Esgotado'
            ) : (
              <>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Adicionar ao Carrinho
              </>
            )}
          </button>
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;
