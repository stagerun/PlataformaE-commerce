import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Shield, Headphones } from 'lucide-react';

function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Encontre os melhores
                <span className="block text-primary-200">produtos online</span>
              </h1>
              <p className="text-xl text-primary-100 mt-6 leading-relaxed">
                Descubra uma seleção cuidadosa de produtos de qualidade com preços incríveis e entrega rápida.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="btn btn-lg bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 text-lg font-semibold"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Comprar Agora
              </Link>
              <Link
                to="/categories"
                className="btn btn-lg border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 text-lg font-semibold"
              >
                Explorar Categorias
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <Truck className="h-6 w-6 text-primary-200" />
                <span className="text-sm">Entrega Rápida</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-6 w-6 text-primary-200" />
                <span className="text-sm">Compra Segura</span>
              </div>
              <div className="flex items-center space-x-3">
                <Headphones className="h-6 w-6 text-primary-200" />
                <span className="text-sm">Suporte 24/7</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-square bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="w-full h-full bg-white/20 rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-32 w-32 text-white/60" />
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary-400 rounded-full opacity-60 animate-bounce-gentle"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-300 rounded-full opacity-60 animate-bounce-gentle" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full"></div>
      </div>
    </section>
  );
}

export default Hero;
