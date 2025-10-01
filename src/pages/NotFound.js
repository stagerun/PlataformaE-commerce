import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home, ArrowLeft } from 'lucide-react';

function NotFound() {
  return (
    <>
      <Helmet>
        <title>Página não encontrada - E-commerce Platform</title>
        <meta name="description" content="A página que você está procurando não foi encontrada" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-secondary-50">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-primary-600">404</h1>
            <h2 className="text-2xl font-semibold text-secondary-900 mt-4">
              Página não encontrada
            </h2>
            <p className="text-secondary-600 mt-2">
              A página que você está procurando não existe ou foi movida.
            </p>
          </div>

          <div className="space-y-4">
            <Link
              to="/"
              className="btn btn-primary btn-lg w-full"
            >
              <Home className="h-5 w-5 mr-2" />
              Voltar ao Início
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="btn btn-outline btn-lg w-full"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Voltar
            </button>
          </div>

          <div className="mt-8 text-sm text-secondary-500">
            <p>Se você acredita que isso é um erro, entre em contato conosco.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default NotFound;
