import React from 'react';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Eletrônicos',
      description: 'Smartphones, notebooks, tablets e acessórios',
      image: '/api/placeholder/300/200',
      productCount: 156
    },
    {
      id: 2,
      name: 'Roupas',
      description: 'Vestuário masculino, feminino e infantil',
      image: '/api/placeholder/300/200',
      productCount: 89
    },
    {
      id: 3,
      name: 'Casa e Jardim',
      description: 'Decoração, móveis e utensílios domésticos',
      image: '/api/placeholder/300/200',
      productCount: 234
    },
    {
      id: 4,
      name: 'Esportes',
      description: 'Equipamentos e acessórios esportivos',
      image: '/api/placeholder/300/200',
      productCount: 67
    },
    {
      id: 5,
      name: 'Livros',
      description: 'Livros físicos e digitais de todas as categorias',
      image: '/api/placeholder/300/200',
      productCount: 445
    },
    {
      id: 6,
      name: 'Beleza',
      description: 'Cosméticos, perfumes e produtos de beleza',
      image: '/api/placeholder/300/200',
      productCount: 123
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-4">Categorias</h1>
        <p className="text-secondary-600 text-lg">
          Explore nossas categorias e encontre exatamente o que você procura
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="card card-hover p-6">
            <div className="aspect-video bg-secondary-100 rounded-lg mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <p className="text-sm text-secondary-600">Categoria</p>
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                {category.name}
              </h3>
              <p className="text-secondary-600 mb-4">
                {category.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-secondary-500">
                  {category.productCount} produtos
                </span>
                <button className="btn btn-primary btn-sm">
                  Ver Produtos
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Seção de destaque */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-secondary-900 mb-8 text-center">
          Categorias em Destaque
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card p-8 bg-gradient-to-r from-primary-50 to-primary-100">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary-900">Eletrônicos</h3>
                <p className="text-secondary-600">As melhores ofertas em tecnologia</p>
              </div>
            </div>
          </div>
          
          <div className="card p-8 bg-gradient-to-r from-success-50 to-success-100">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-success-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary-900">Roupas</h3>
                <p className="text-secondary-600">Moda para todas as ocasiões</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
