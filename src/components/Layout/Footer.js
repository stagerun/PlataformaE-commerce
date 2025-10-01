import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">E-commerce Platform</h3>
            <p className="text-secondary-300 text-sm leading-relaxed">
              Sua loja online de confiança com produtos de qualidade e atendimento excepcional.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-secondary-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-secondary-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-secondary-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Produtos
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Categorias
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Atendimento</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/help"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Central de Ajuda
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Política de Envio
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Devoluções
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary-400" />
                <span className="text-secondary-300 text-sm">contato@ecommerce.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary-400" />
                <span className="text-secondary-300 text-sm">(11) 99999-9999</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary-400 mt-0.5" />
                <span className="text-secondary-300 text-sm">
                  São Paulo, SP<br />
                  Brasil
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-secondary-400 text-sm">
              © {currentYear} E-commerce Platform. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/terms"
                className="text-secondary-400 hover:text-white transition-colors text-sm"
              >
                Termos de Uso
              </Link>
              <Link
                to="/privacy"
                className="text-secondary-400 hover:text-white transition-colors text-sm"
              >
                Política de Privacidade
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
