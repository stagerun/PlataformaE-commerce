import React from 'react';

const Addresses = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Meus Endereços</h1>
        <button className="btn btn-primary">Adicionar Endereço</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Endereço principal */}
        <div className="card p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-semibold text-secondary-900">Casa</h3>
            <span className="badge badge-primary">Principal</span>
          </div>
          <div className="text-secondary-600 mb-4">
            <p>João Silva Santos</p>
            <p>Rua das Flores, 123</p>
            <p>Centro - São Paulo/SP</p>
            <p>CEP: 01234-567</p>
            <p>Tel: (11) 99999-9999</p>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-outline btn-sm">Editar</button>
            <button className="btn btn-ghost btn-sm text-error-600">Remover</button>
          </div>
        </div>
        
        {/* Endereço secundário */}
        <div className="card p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-semibold text-secondary-900">Trabalho</h3>
            <span className="badge badge-secondary">Secundário</span>
          </div>
          <div className="text-secondary-600 mb-4">
            <p>João Silva Santos</p>
            <p>Av. Paulista, 1000</p>
            <p>Bela Vista - São Paulo/SP</p>
            <p>CEP: 01310-100</p>
            <p>Tel: (11) 99999-9999</p>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-outline btn-sm">Editar</button>
            <button className="btn btn-ghost btn-sm text-error-600">Remover</button>
          </div>
        </div>
        
        {/* Card para adicionar novo endereço */}
        <div className="card p-6 border-dashed border-2 border-secondary-300 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="font-semibold text-secondary-900 mb-2">Adicionar Endereço</h3>
            <p className="text-secondary-600 text-sm mb-4">Adicione um novo endereço de entrega</p>
            <button className="btn btn-outline btn-sm">Adicionar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Addresses;
