# 🛒 Plataforma de E-commerce

Uma plataforma moderna e completa de e-commerce construída com React, Tailwind CSS e tecnologias web atuais. O projeto oferece uma experiência de compra online completa com interface intuitiva e funcionalidades avançadas.

## 🚀 Tecnologias Utilizadas

### Frontend
- **React 18.2.0** - Biblioteca principal para interface
- **React Router DOM 6.20.1** - Roteamento de páginas
- **Tailwind CSS 3.3.6** - Framework CSS utilitário
- **Framer Motion 10.16.16** - Animações e transições
- **React Query 3.39.3** - Gerenciamento de estado do servidor
- **React Hook Form 7.48.2** - Formulários performáticos
- **React Hot Toast 2.4.1** - Notificações elegantes
- **Lucide React 0.294.0** - Ícones modernos

### Ferramentas de Desenvolvimento
- **ESLint 8.54.0** - Linting de código
- **Prettier 3.1.0** - Formatação de código
- **PostCSS 8.4.32** - Processamento CSS
- **Autoprefixer 10.4.16** - Prefixos CSS automáticos

### Integrações
- **Stripe** - Processamento de pagamentos
- **Axios 1.6.2** - Cliente HTTP
- **React Helmet Async 1.3.0** - Gerenciamento de meta tags

## 📁 Estrutura do Projeto

```
src/
├── components/           # Componentes reutilizáveis
│   ├── Auth/            # Componentes de autenticação
│   ├── Home/            # Componentes da página inicial
│   ├── Layout/          # Layout principal (Header, Footer)
│   ├── Product/         # Componentes de produtos
│   ├── Search/          # Componentes de busca
│   ├── UI/              # Componentes de interface
│   └── User/            # Componentes de usuário
├── contexts/            # Contextos React (Auth, Cart)
├── pages/               # Páginas da aplicação
│   ├── Admin/           # Páginas administrativas
│   ├── Auth/            # Páginas de autenticação
│   ├── Profile/         # Páginas de perfil
│   └── ...              # Outras páginas
├── services/            # Serviços e APIs
└── index.css            # Estilos globais
```

## 🎯 Funcionalidades

### 🛍️ E-commerce
- **Catálogo de Produtos** - Visualização e busca de produtos
- **Carrinho de Compras** - Adicionar, remover e gerenciar itens
- **Checkout Completo** - Processo de finalização de compra
- **Categorias** - Navegação por categorias de produtos
- **Busca Avançada** - Sistema de busca inteligente

### 👤 Autenticação e Usuário
- **Login/Registro** - Sistema de autenticação completo
- **Recuperação de Senha** - Reset de senha por email
- **Perfil do Usuário** - Gerenciamento de dados pessoais
- **Histórico de Pedidos** - Visualização de compras anteriores
- **Endereços** - Gerenciamento de endereços de entrega

### 🔐 Área Administrativa
- **Dashboard** - Visão geral com estatísticas
- **Gerenciamento de Produtos** - CRUD completo de produtos
- **Gestão de Pedidos** - Acompanhamento e atualização de status
- **Administração de Usuários** - Gerenciamento de usuários do sistema

### 💳 Pagamentos
- **Stripe Integration** - Processamento seguro de pagamentos
- **Múltiplas Formas** - Cartão, PIX, Boleto
- **Gestão de Reembolsos** - Sistema de devoluções

## 🚀 Instalação e Configuração

### Pré-requisitos
- Node.js 16+ 
- npm ou yarn
- Git

### 1. Clone o repositório
```bash
git clone https://github.com/stagerun/PlataformaE-commerce.git
cd PlataformaE-commerce/frontend
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### 4. Execute o projeto
```bash
npm start
```

O projeto estará disponível em `http://localhost:3000`

## 📱 Páginas e Rotas

### Páginas Públicas
- `/` - Página inicial
- `/products` - Catálogo de produtos
- `/products/:id` - Detalhes do produto
- `/categories` - Página de categorias
- `/about` - Sobre a empresa
- `/cart` - Carrinho de compras
- `/login` - Login
- `/register` - Registro
- `/forgot-password` - Recuperação de senha

### Páginas Protegidas (Usuário)
- `/checkout` - Finalização de compra
- `/profile` - Perfil do usuário
- `/orders` - Histórico de pedidos
- `/orders/:id` - Detalhes do pedido
- `/addresses` - Endereços de entrega

### Páginas Administrativas
- `/admin/dashboard` - Dashboard administrativo
- `/admin/products` - Gerenciamento de produtos
- `/admin/orders` - Gestão de pedidos
- `/admin/users` - Administração de usuários

## 🎨 Design System

### Cores
- **Primary**: Azul (#3b82f6) - Cor principal da marca
- **Secondary**: Cinza (#64748b) - Cores neutras
- **Success**: Verde (#22c55e) - Sucesso e confirmações
- **Warning**: Amarelo (#f59e0b) - Avisos
- **Error**: Vermelho (#ef4444) - Erros e alertas

### Tipografia
- **Fonte Principal**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700
- **Responsiva**: Adaptável a todos os dispositivos

### Componentes
- **Botões**: 5 variações (primary, secondary, outline, ghost, success)
- **Cards**: Com hover effects e sombras suaves
- **Formulários**: Inputs estilizados com validação visual
- **Badges**: Indicadores de status e categorias

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm start              # Inicia o servidor de desenvolvimento

# Build
npm run build          # Cria build de produção
npm run test           # Executa testes

# Qualidade de Código
npm run lint           # Verifica problemas de código
npm run lint:fix       # Corrige problemas automaticamente
npm run format         # Formata o código com Prettier
```

## 📦 Dependências Principais

### Produção
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.1",
  "tailwindcss": "^3.3.6",
  "framer-motion": "^10.16.16",
  "react-query": "^3.39.3",
  "react-hook-form": "^7.48.2",
  "react-hot-toast": "^2.4.1",
  "lucide-react": "^0.294.0",
  "axios": "^1.6.2"
}
```

### Desenvolvimento
```json
{
  "eslint": "^8.54.0",
  "prettier": "^3.1.0",
  "autoprefixer": "^10.4.16",
  "postcss": "^8.4.32"
}
```

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte o repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Netlify
1. Build command: `npm run build`
2. Publish directory: `build`
3. Configure variáveis de ambiente

### Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📋 Roadmap

### Próximas Funcionalidades
- [ ] Sistema de avaliações de produtos
- [ ] Wishlist/Favoritos
- [ ] Chat de suporte em tempo real
- [ ] Notificações push
- [ ] App mobile (React Native)
- [ ] Integração com redes sociais
- [ ] Sistema de cupons e promoções
- [ ] Relatórios avançados

### Melhorias Técnicas
- [ ] Testes automatizados (Jest, Cypress)
- [ ] PWA (Progressive Web App)
- [ ] Otimização de performance
- [ ] Internacionalização (i18n)
- [ ] Acessibilidade (a11y)

## 🐛 Problemas Conhecidos

- Algumas animações podem não funcionar em navegadores antigos
- O sistema de busca precisa de backend para funcionar completamente
- Algumas funcionalidades administrativas requerem autenticação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe

- **Desenvolvedor Principal**: [Seu Nome]
- **Design**: [Nome do Designer]
- **Backend**: [Nome do Backend Developer]

## 📞 Suporte

- **Email**: suporte@plataforma-ecommerce.com
- **Discord**: [Link do Discord]
- **Issues**: [GitHub Issues](https://github.com/stagerun/PlataformaE-commerce/issues)

## 🙏 Agradecimentos

- Comunidade React
- Equipe do Tailwind CSS
- Contribuidores do Lucide Icons
- Stack Overflow

---

**⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!**