import React from 'react';

const AdminUsers = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Gerenciar Usuários</h1>
        <button className="btn btn-primary">Adicionar Usuário</button>
      </div>
      
      <div className="card p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-4">
            <input type="text" className="input" placeholder="Buscar usuários..." />
            <select className="input">
              <option>Todos os tipos</option>
              <option>Administrador</option>
              <option>Cliente</option>
              <option>Moderador</option>
            </select>
            <select className="input">
              <option>Todos os status</option>
              <option>Ativo</option>
              <option>Inativo</option>
              <option>Bloqueado</option>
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
                <th className="text-left py-3 px-4">Usuário</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Tipo</th>
                <th className="text-left py-3 px-4">Cadastro</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-semibold">JS</span>
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900">João Silva</p>
                      <p className="text-sm text-secondary-600">ID: #1001</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-secondary-600">joao@email.com</td>
                <td className="py-4 px-4">
                  <span className="badge badge-primary">Administrador</span>
                </td>
                <td className="py-4 px-4 text-secondary-600">15/01/2024</td>
                <td className="py-4 px-4">
                  <span className="badge badge-success">Ativo</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Editar</button>
                    <button className="btn btn-ghost btn-sm text-error-600">Bloquear</button>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
                      <span className="text-secondary-600 font-semibold">MS</span>
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900">Maria Santos</p>
                      <p className="text-sm text-secondary-600">ID: #1002</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-secondary-600">maria@email.com</td>
                <td className="py-4 px-4">
                  <span className="badge badge-secondary">Cliente</span>
                </td>
                <td className="py-4 px-4 text-secondary-600">14/01/2024</td>
                <td className="py-4 px-4">
                  <span className="badge badge-success">Ativo</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Editar</button>
                    <button className="btn btn-ghost btn-sm text-error-600">Bloquear</button>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-secondary-100">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-warning-100 rounded-full flex items-center justify-center">
                      <span className="text-warning-600 font-semibold">PC</span>
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900">Pedro Costa</p>
                      <p className="text-sm text-secondary-600">ID: #1003</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-secondary-600">pedro@email.com</td>
                <td className="py-4 px-4">
                  <span className="badge badge-warning">Moderador</span>
                </td>
                <td className="py-4 px-4 text-secondary-600">13/01/2024</td>
                <td className="py-4 px-4">
                  <span className="badge badge-error">Bloqueado</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Editar</button>
                    <button className="btn btn-ghost btn-sm text-success-600">Desbloquear</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-between items-center mt-6">
          <p className="text-secondary-600">Mostrando 1-10 de 150 usuários</p>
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

export default AdminUsers;
