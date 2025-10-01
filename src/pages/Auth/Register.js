import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-secondary-900">
            Criar Conta
          </h2>
          <p className="mt-2 text-center text-sm text-secondary-600">
            Já tem uma conta?{' '}
            <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
              Faça login
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="label">Nome Completo</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Seu nome completo"
              />
            </div>
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                className="input w-full"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="label">Senha</label>
              <input
                type="password"
                className="input w-full"
                placeholder="Sua senha"
              />
            </div>
            <div>
              <label className="label">Confirmar Senha</label>
              <input
                type="password"
                className="input w-full"
                placeholder="Confirme sua senha"
              />
            </div>
          </div>

          <div>
            <button type="submit" className="btn btn-primary w-full btn-lg">
              Criar Conta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
