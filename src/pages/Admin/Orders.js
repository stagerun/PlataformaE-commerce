import React from 'react';

const AdminOrders = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Gerenciar Pedidos</h1>
        <div className="flex gap-2">
          <button className="btn btn-outline btn-sm">Exportar</button>
          <button className="btn btn-primary btn-sm">Novo Pedido</button>
        </div>
      </div>
      
      <div className="card p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-4">
            <input type="text" className="input" placeholder="Buscar pedidos..." />
            <select className="input">
              <option>Todos os status</option>
              <option>Pendente</option>
              <option>Processando</option>
              <option>Enviado</option>
              <option>Entregue</option>
              <option>Cancelado</option>
            </select>
            <input type="date" className="input" />
          </div>
          <button className="btn btn-outline btn-sm">Filtrar</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-secondary-200">
                <th className="text-left py-3 px-4">Pedido</th>
                <th className="text-left py-3 px-4">Cliente</th>
                <th className="text-left py-3 px-4">Data</th>
                <th className="text-left py-3 px-4">Total</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <p className="font-medium text-secondary-900">#12345</p>
                  <p className="text-sm text-secondary-600">2 itens</p>
                </td>
                <td className="py-4 px-4">
                  <p className="font-medium text-secondary-900">João Silva</p>
                  <p className="text-sm text-secondary-600">joao@email.com</p>
                </td>
                <td className="py-4 px-4 text-secondary-600">15/01/2024</td>
                <td className="py-4 px-4 font-semibold">R$ 199,90</td>
                <td className="py-4 px-4">
                  <span className="badge badge-success">Entregue</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Ver</button>
                    <button className="btn btn-outline btn-sm">Editar</button>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <p className="font-medium text-secondary-900">#12344</p>
                  <p className="text-sm text-secondary-600">1 item</p>
                </td>
                <td className="py-4 px-4">
                  <p className="font-medium text-secondary-900">Maria Santos</p>
                  <p className="text-sm text-secondary-600">maria@email.com</p>
                </td>
                <td className="py-4 px-4 text-secondary-600">14/01/2024</td>
                <td className="py-4 px-4 font-semibold">R$ 89,90</td>
                <td className="py-4 px-4">
                  <span className="badge badge-warning">Em Trânsito</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Ver</button>
                    <button className="btn btn-outline btn-sm">Editar</button>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <p className="font-medium text-secondary-900">#12343</p>
                  <p className="text-sm text-secondary-600">3 itens</p>
                </td>
                <td className="py-4 px-4">
                  <p className="font-medium text-secondary-900">Pedro Costa</p>
                  <p className="text-sm text-secondary-600">pedro@email.com</p>
                </td>
                <td className="py-4 px-4 text-secondary-600">13/01/2024</td>
                <td className="py-4 px-4 font-semibold">R$ 299,70</td>
                <td className="py-4 px-4">
                  <span className="badge badge-primary">Processando</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Ver</button>
                    <button className="btn btn-outline btn-sm">Editar</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-between items-center mt-6">
          <p className="text-secondary-600">Mostrando 1-10 de 25 pedidos</p>
          <div className="flex gap-2">
            <button className="btn btn-outline btn-sm">Anterior</button>
            <button className="btn btn-primary btn-sm">1</button>
            <button className="btn btn-outline btn-sm">2</button>
            <button className="btn btn-outline btn-sm">3</button>
            <button className="btn btn-outline btn-sm">Próximo</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
