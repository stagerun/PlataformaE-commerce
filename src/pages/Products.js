import React from 'react';

const Products = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Produtos</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Placeholder para produtos */}
        <div className="card card-hover p-4">
          <div className="aspect-square bg-secondary-100 rounded-lg mb-4"></div>
          <h3 className="font-semibold text-secondary-900 mb-2">Produto Exemplo</h3>
          <p className="text-secondary-600 text-sm mb-4">Descrição do produto</p>
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-primary-600">R$ 99,90</span>
            <button className="btn btn-primary btn-sm">Adicionar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
