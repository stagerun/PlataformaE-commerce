import React from 'react';
import { Truck, Shield, RotateCcw, Headphones, CreditCard, Award } from 'lucide-react';

function Features() {
  const features = [
    {
      icon: Truck,
      title: 'Entrega Rápida',
      description: 'Receba seus produtos em até 2 dias úteis em todo o Brasil'
    },
    {
      icon: Shield,
      title: 'Compra Segura',
      description: 'Seus dados protegidos com criptografia de ponta a ponta'
    },
    {
      icon: RotateCcw,
      title: 'Troca Fácil',
      description: '30 dias para trocar ou devolver qualquer produto'
    },
    {
      icon: Headphones,
      title: 'Suporte 24/7',
      description: 'Nossa equipe está sempre disponível para ajudar'
    },
    {
      icon: CreditCard,
      title: 'Pagamento Flexível',
      description: 'Pague como quiser: cartão, PIX, boleto ou parcelado'
    },
    {
      icon: Award,
      title: 'Qualidade Garantida',
      description: 'Produtos selecionados com rigoroso controle de qualidade'
    }
  ];

  return (
    <section className="py-16 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            Por que escolher nossa plataforma?
          </h2>
          <p className="text-lg text-secondary-600">
            Oferecemos a melhor experiência de compra online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 text-center hover:shadow-medium transition-all duration-200 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-secondary-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
