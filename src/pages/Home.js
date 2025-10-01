import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Hero from '../components/Home/Hero';
import Categories from '../components/Home/Categories';
import Features from '../components/Home/Features';

// Dados mockados para produtos em destaque
const featuredProducts = [
  {
    _id: '1',
    name: 'Smartphone Galaxy S24',
    price: 2999.90,
    originalPrice: 3499.90,
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 156,
    category: 'Eletrônicos',
    isNew: true,
    discount: 14
  },
  {
    _id: '2',
    name: 'Notebook Dell Inspiron',
    price: 2499.90,
    originalPrice: 2999.90,
    image: '/api/placeholder/300/300',
    rating: 4.6,
    reviews: 89,
    category: 'Eletrônicos',
    isNew: false,
    discount: 17
  },
  {
    _id: '3',
    name: 'Tênis Nike Air Max',
    price: 399.90,
    originalPrice: 499.90,
    image: '/api/placeholder/300/300',
    rating: 4.7,
    reviews: 234,
    category: 'Esportes',
    isNew: true,
    discount: 20
  },
  {
    _id: '4',
    name: 'Camiseta Premium',
    price: 79.90,
    originalPrice: 99.90,
    image: '/api/placeholder/300/300',
    rating: 4.5,
    reviews: 67,
    category: 'Roupas',
    isNew: false,
    discount: 20
  }
];

function Home() {

  return (
    <>
      <Helmet>
        <title>E-commerce Platform - Sua loja online de confiança</title>
        <meta name="description" content="Descubra produtos incríveis na nossa plataforma de e-commerce. Qualidade, preços justos e entrega rápida." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <Hero />

        {/* Categories Section */}
        <section className="py-16 bg-secondary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">
                Explore por Categorias
              </h2>
              <p className="text-lg text-secondary-600">
                Encontre exatamente o que você procura
              </p>
            </div>
            <Categories />
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">
                Produtos em Destaque
              </h2>
              <p className="text-lg text-secondary-600">
                Os produtos mais populares da nossa loja
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div key={product._id} className="card card-hover p-4">
                  <div className="aspect-square bg-secondary-100 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      </div>
                      <p className="text-sm text-secondary-600">Produto</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {product.isNew && (
                        <span className="badge badge-primary text-xs">Novo</span>
                      )}
                      {product.discount > 0 && (
                        <span className="badge badge-success text-xs">-{product.discount}%</span>
                      )}
                    </div>
                    
                    <h3 className="font-semibold text-secondary-900 line-clamp-2">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center gap-1 mb-2">
                      <div className="flex text-warning-500">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4" fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-secondary-600">({product.reviews})</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-primary-600">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-secondary-500 line-through">
                          R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                        </span>
                      )}
                    </div>
                    
                    <button className="btn btn-primary w-full btn-sm">
                      Adicionar ao Carrinho
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/products"
                className="btn btn-primary btn-lg"
              >
                Ver Todos os Produtos
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <Features />

        {/* Newsletter Section */}
        <section className="py-16 bg-primary-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Fique por dentro das novidades
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Receba ofertas exclusivas e seja o primeiro a saber sobre novos produtos
            </p>
            <div className="max-w-md mx-auto flex">
              <input
                type="email"
                placeholder="Seu melhor email"
                className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-primary-300"
              />
              <button className="bg-white text-primary-600 px-6 py-3 rounded-r-lg font-semibold hover:bg-primary-50 transition-colors">
                Inscrever
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
