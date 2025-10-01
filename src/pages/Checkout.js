import React from 'react';

const Checkout = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Finalizar Compra</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="card p-6 mb-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Informações de Entrega</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Nome Completo</label>
                <input type="text" className="input w-full" placeholder="Seu nome completo" />
              </div>
              <div>
                <label className="label">Endereço</label>
                <input type="text" className="input w-full" placeholder="Rua, número, complemento" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Cidade</label>
                  <input type="text" className="input w-full" placeholder="Sua cidade" />
                </div>
                <div>
                  <label className="label">CEP</label>
                  <input type="text" className="input w-full" placeholder="00000-000" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Forma de Pagamento</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" id="credit" className="text-primary-600" />
                <label htmlFor="credit" className="label">Cartão de Crédito</label>
              </div>
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" id="pix" className="text-primary-600" />
                <label htmlFor="pix" className="label">PIX</label>
              </div>
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" id="boleto" className="text-primary-600" />
                <label htmlFor="boleto" className="label">Boleto Bancário</label>
              </div>
            </div>
          </div>
        </div>
        
        <div>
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
            <button className="btn btn-primary w-full btn-lg">Confirmar Pedido</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
