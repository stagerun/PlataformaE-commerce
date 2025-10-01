import React from 'react';

const Cart = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Carrinho de Compras</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Itens no Carrinho</h2>
            <div className="space-y-4">
              {/* Placeholder para itens do carrinho */}
              <div className="flex items-center gap-4 p-4 border border-secondary-200 rounded-lg">
                <div className="w-16 h-16 bg-secondary-100 rounded"></div>
                <div className="flex-1">
                  <h3 className="font-medium text-secondary-900">Produto Exemplo</h3>
                  <p className="text-secondary-600 text-sm">R$ 99,90</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn btn-outline btn-sm">-</button>
                  <span className="px-3">1</span>
                  <button className="btn btn-outline btn-sm">+</button>
                </div>
                <button className="btn btn-ghost btn-sm text-error-600">Remover</button>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Resumo do Pedido</h2>
            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>R$ 99,90</span>
              </div>
              <div className="flex justify-between">
                <span>Frete:</span>
                <span>R$ 10,00</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>R$ 109,90</span>
              </div>
            </div>
            <button className="btn btn-primary w-full btn-lg">Finalizar Compra</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
