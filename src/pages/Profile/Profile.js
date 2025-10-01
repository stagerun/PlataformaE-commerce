import React from 'react';

const Profile = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Meu Perfil</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Informações Pessoais</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Nome</label>
                  <input type="text" className="input w-full" defaultValue="João Silva" />
                </div>
                <div>
                  <label className="label">Sobrenome</label>
                  <input type="text" className="input w-full" defaultValue="Santos" />
                </div>
              </div>
              <div>
                <label className="label">Email</label>
                <input type="email" className="input w-full" defaultValue="joao@email.com" />
              </div>
              <div>
                <label className="label">Telefone</label>
                <input type="tel" className="input w-full" defaultValue="(11) 99999-9999" />
              </div>
              <div>
                <label className="label">Data de Nascimento</label>
                <input type="date" className="input w-full" />
              </div>
              <button type="submit" className="btn btn-primary">Salvar Alterações</button>
            </form>
          </div>
        </div>
        
        <div>
          <div className="card p-6 mb-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Alterar Senha</h2>
            <form className="space-y-4">
              <div>
                <label className="label">Senha Atual</label>
                <input type="password" className="input w-full" />
              </div>
              <div>
                <label className="label">Nova Senha</label>
                <input type="password" className="input w-full" />
              </div>
              <div>
                <label className="label">Confirmar Nova Senha</label>
                <input type="password" className="input w-full" />
              </div>
              <button type="submit" className="btn btn-outline w-full">Alterar Senha</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
