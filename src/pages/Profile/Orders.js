import React from 'react';

const Orders = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Meus Pedidos</h1>
      <div className="space-y-6">
        {/* Placeholder para pedidos */}
        <div className="card p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900">Pedido #12345</h3>
              <p className="text-secondary-600">Realizado em 15/01/2024</p>
            </div>
            <span className="badge badge-success">Entregue</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-sm text-secondary-600">Total</p>
              <p className="font-semibold">R$ 199,90</p>
            </div>
            <div>
              <p className="text-sm text-secondary-600">Itens</p>
              <p className="font-semibold">2 produtos</p>
            </div>
            <div>
              <p className="text-sm text-secondary-600">Status</p>
              <p className="font-semibold text-success-600">Entregue</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-outline btn-sm">Ver Detalhes</button>
            <button className="btn btn-ghost btn-sm">Avaliar</button>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900">Pedido #12344</h3>
              <p className="text-secondary-600">Realizado em 10/01/2024</p>
            </div>
            <span className="badge badge-warning">Em Trânsito</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-sm text-secondary-600">Total</p>
              <p className="font-semibold">R$ 89,90</p>
            </div>
            <div>
              <p className="text-sm text-secondary-600">Itens</p>
              <p className="font-semibold">1 produto</p>
            </div>
            <div>
              <p className="text-sm text-secondary-600">Status</p>
              <p className="font-semibold text-warning-600">Em Trânsito</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-outline btn-sm">Ver Detalhes</button>
            <button className="btn btn-ghost btn-sm">Rastrear</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
