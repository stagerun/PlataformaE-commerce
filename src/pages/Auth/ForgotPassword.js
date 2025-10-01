import React from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-secondary-900">
            Esqueci minha senha
          </h2>
          <p className="mt-2 text-center text-sm text-secondary-600">
            Digite seu email para receber instruções de recuperação
          </p>
        </div>
        <form className="mt-8 space-y-6">
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              className="input w-full"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <button type="submit" className="btn btn-primary w-full btn-lg">
              Enviar Instruções
            </button>
          </div>
          
          <div className="text-center">
            <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
              Voltar ao login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
