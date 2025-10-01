import React from 'react';

const AdminProducts = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Gerenciar Produtos</h1>
        <button className="btn btn-primary">Adicionar Produto</button>
      </div>
      
      <div className="card p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-4">
            <input type="text" className="input" placeholder="Buscar produtos..." />
            <select className="input">
              <option>Todas as categorias</option>
              <option>Eletrônicos</option>
              <option>Roupas</option>
              <option>Casa</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-outline btn-sm">Filtrar</button>
            <button className="btn btn-ghost btn-sm">Exportar</button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-secondary-200">
                <th className="text-left py-3 px-4">Produto</th>
                <th className="text-left py-3 px-4">Categoria</th>
                <th className="text-left py-3 px-4">Preço</th>
                <th className="text-left py-3 px-4">Estoque</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-secondary-100 rounded"></div>
                    <div>
                      <p className="font-medium text-secondary-900">Produto Exemplo 1</p>
                      <p className="text-sm text-secondary-600">ID: #12345</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-secondary-600">Eletrônicos</td>
                <td className="py-4 px-4 font-semibold">R$ 199,90</td>
                <td className="py-4 px-4">25 unidades</td>
                <td className="py-4 px-4">
                  <span className="badge badge-success">Ativo</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Editar</button>
                    <button className="btn btn-ghost btn-sm text-error-600">Excluir</button>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-secondary-100 rounded"></div>
                    <div>
                      <p className="font-medium text-secondary-900">Produto Exemplo 2</p>
                      <p className="text-sm text-secondary-600">ID: #12346</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-secondary-600">Roupas</td>
                <td className="py-4 px-4 font-semibold">R$ 89,90</td>
                <td className="py-4 px-4">0 unidades</td>
                <td className="py-4 px-4">
                  <span className="badge badge-error">Sem Estoque</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Editar</button>
                    <button className="btn btn-ghost btn-sm text-error-600">Excluir</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-between items-center mt-6">
          <p className="text-secondary-600">Mostrando 1-10 de 50 produtos</p>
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

export default AdminProducts;
