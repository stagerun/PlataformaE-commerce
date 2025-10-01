import React from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Detalhes do Produto {id}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="aspect-square bg-secondary-100 rounded-lg"></div>
        <div>
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">Nome do Produto</h2>
          <p className="text-secondary-600 mb-6">Descrição detalhada do produto</p>
          <div className="text-3xl font-bold text-primary-600 mb-6">R$ 99,90</div>
          <div className="flex gap-4">
            <button className="btn btn-primary btn-lg">Adicionar ao Carrinho</button>
            <button className="btn btn-outline btn-lg">Favoritar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
