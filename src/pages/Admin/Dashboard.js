import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Dashboard Administrativo</h1>
      
      {/* Cards de estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-600 text-sm">Vendas Hoje</p>
              <p className="text-2xl font-bold text-secondary-900">R$ 2.450</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-600 text-sm">Pedidos</p>
              <p className="text-2xl font-bold text-secondary-900">156</p>
            </div>
            <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-600 text-sm">Produtos</p>
              <p className="text-2xl font-bold text-secondary-900">1.234</p>
            </div>
            <div className="w-12 h-12 bg-warning-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-warning-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-600 text-sm">Usuários</p>
              <p className="text-2xl font-bold text-secondary-900">5.678</p>
            </div>
            <div className="w-12 h-12 bg-error-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-error-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Gráficos e tabelas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-secondary-900 mb-4">Pedidos Recentes</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 border border-secondary-200 rounded-lg">
              <div>
                <p className="font-medium text-secondary-900">Pedido #12345</p>
                <p className="text-sm text-secondary-600">João Silva</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">R$ 199,90</p>
                <span className="badge badge-success">Entregue</span>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 border border-secondary-200 rounded-lg">
              <div>
                <p className="font-medium text-secondary-900">Pedido #12344</p>
                <p className="text-sm text-secondary-600">Maria Santos</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">R$ 89,90</p>
                <span className="badge badge-warning">Em Trânsito</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-secondary-900 mb-4">Produtos em Destaque</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary-100 rounded"></div>
              <div className="flex-1">
                <p className="font-medium text-secondary-900">Produto Exemplo 1</p>
                <p className="text-sm text-secondary-600">50 vendas</p>
              </div>
              <span className="text-success-600 font-semibold">+15%</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary-100 rounded"></div>
              <div className="flex-1">
                <p className="font-medium text-secondary-900">Produto Exemplo 2</p>
                <p className="text-sm text-secondary-600">32 vendas</p>
              </div>
              <span className="text-success-600 font-semibold">+8%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
