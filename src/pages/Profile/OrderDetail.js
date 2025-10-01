import React from 'react';
import { useParams } from 'react-router-dom';

const OrderDetail = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Pedido #{id}</h1>
        <p className="text-secondary-600">Realizado em 15/01/2024</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card p-6 mb-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Itens do Pedido</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 border border-secondary-200 rounded-lg">
                <div className="w-16 h-16 bg-secondary-100 rounded"></div>
                <div className="flex-1">
                  <h3 className="font-medium text-secondary-900">Produto Exemplo 1</h3>
                  <p className="text-secondary-600 text-sm">Quantidade: 1</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">R$ 99,90</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 border border-secondary-200 rounded-lg">
                <div className="w-16 h-16 bg-secondary-100 rounded"></div>
                <div className="flex-1">
                  <h3 className="font-medium text-secondary-900">Produto Exemplo 2</h3>
                  <p className="text-secondary-600 text-sm">Quantidade: 1</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">R$ 89,90</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Endereço de Entrega</h2>
            <div className="text-secondary-600">
              <p>João Silva Santos</p>
              <p>Rua das Flores, 123</p>
              <p>Centro - São Paulo/SP</p>
              <p>CEP: 01234-567</p>
            </div>
          </div>
        </div>
        
        <div>
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Resumo do Pedido</h2>
            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>R$ 189,80</span>
              </div>
              <div className="flex justify-between">
                <span>Frete:</span>
                <span>R$ 10,00</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>R$ 199,80</span>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="font-semibold text-secondary-900 mb-2">Status do Pedido</h3>
              <span className="badge badge-success">Entregue</span>
            </div>
            
            <div className="space-y-2">
              <button className="btn btn-outline w-full">Baixar Nota Fiscal</button>
              <button className="btn btn-ghost w-full">Avaliar Produtos</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
