import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-secondary-900 mb-6">
          Sobre Nós
        </h1>
        <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
          Somos uma plataforma de e-commerce moderna, dedicada a oferecer a melhor experiência de compra online com produtos de qualidade e atendimento excepcional.
        </p>
      </div>

      {/* Nossa História */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-3xl font-bold text-secondary-900 mb-6">Nossa História</h2>
          <div className="space-y-4 text-secondary-600">
            <p>
              Fundada em 2020, nossa empresa nasceu com a missão de revolucionar o comércio eletrônico, 
              oferecendo uma experiência única e personalizada para nossos clientes.
            </p>
            <p>
              Começamos como uma pequena startup com grandes sonhos e, ao longo dos anos, 
              crescemos para nos tornarmos uma das principais plataformas de e-commerce do país.
            </p>
            <p>
              Hoje, atendemos milhares de clientes em todo o Brasil, oferecendo produtos de qualidade 
              e um serviço de atendimento que coloca o cliente sempre em primeiro lugar.
            </p>
          </div>
        </div>
        <div className="aspect-video bg-secondary-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <p className="text-secondary-600">Nossa História</p>
          </div>
        </div>
      </div>

      {/* Nossos Valores */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-secondary-900 mb-8 text-center">Nossos Valores</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">Paixão</h3>
            <p className="text-secondary-600">
              Amamos o que fazemos e isso se reflete em cada produto e serviço que oferecemos.
            </p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">Qualidade</h3>
            <p className="text-secondary-600">
              Comprometemo-nos a oferecer apenas produtos de alta qualidade e durabilidade.
            </p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-warning-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">Comunidade</h3>
            <p className="text-secondary-600">
              Valorizamos a conexão com nossos clientes e a construção de relacionamentos duradouros.
            </p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-error-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">Inovação</h3>
            <p className="text-secondary-600">
              Estamos sempre buscando novas formas de melhorar a experiência de compra.
            </p>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="bg-primary-50 rounded-lg p-8 mb-16">
        <h2 className="text-3xl font-bold text-secondary-900 mb-8 text-center">Números que Nos Orgulham</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">50K+</div>
            <div className="text-secondary-600">Clientes Satisfeitos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">1M+</div>
            <div className="text-secondary-600">Produtos Vendidos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">99%</div>
            <div className="text-secondary-600">Satisfação do Cliente</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
            <div className="text-secondary-600">Suporte Disponível</div>
          </div>
        </div>
      </div>

      {/* Equipe */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-secondary-900 mb-8 text-center">Nossa Equipe</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-6 text-center">
            <div className="w-24 h-24 bg-secondary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-secondary-600">JS</span>
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">João Silva</h3>
            <p className="text-primary-600 mb-2">CEO & Fundador</p>
            <p className="text-secondary-600 text-sm">
              Visionário e líder, João guia nossa empresa com paixão e dedicação.
            </p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-24 h-24 bg-secondary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-secondary-600">MS</span>
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">Maria Santos</h3>
            <p className="text-primary-600 mb-2">Diretora de Operações</p>
            <p className="text-secondary-600 text-sm">
              Especialista em operações, Maria garante que tudo funcione perfeitamente.
            </p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-24 h-24 bg-secondary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-secondary-600">PC</span>
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">Pedro Costa</h3>
            <p className="text-primary-600 mb-2">Diretor de Tecnologia</p>
            <p className="text-secondary-600 text-sm">
              Inovador tecnológico, Pedro lidera nossa transformação digital.
            </p>
          </div>
        </div>
      </div>

      {/* Contato */}
      <div className="card p-8 text-center">
        <h2 className="text-3xl font-bold text-secondary-900 mb-4">Entre em Contato</h2>
        <p className="text-secondary-600 mb-6">
          Tem alguma dúvida ou sugestão? Adoraríamos ouvir de você!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn btn-primary">Fale Conosco</button>
          <button className="btn btn-outline">Trabalhe Conosco</button>
        </div>
      </div>
    </div>
  );
};

export default About;
