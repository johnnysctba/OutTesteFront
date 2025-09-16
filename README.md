# Golden Raspberry Awards - Avaliação Frontend

Esta é uma aplicação React desenvolvida para exibir informações sobre os indicados e vencedores da categoria "Pior Filme" do Golden Raspberry Awards.

## 📋 Funcionalidades

### Dashboard
- **Anos com múltiplos vencedores**: Tabela mostrando os anos que tiveram mais de um vencedor
- **Top 3 estúdios com mais vitórias**: Ranking dos estúdios com maior número de vitórias
- **Produtores com intervalos entre vitórias**: Tabelas mostrando produtores com maior e menor intervalo entre vitórias
- **Busca por vencedores de ano específico**: Campo de busca para encontrar vencedores de um ano determinado

### Lista de Filmes
- **Listagem paginada**: Exibição de todos os filmes com paginação
- **Filtros**: Filtro por ano e por status de vencedor (Sim/Não)
- **Informações detalhadas**: ID, ano, título e status de vencedor

## 🚀 Tecnologias Utilizadas

- **React 19.1.0**: Biblioteca principal para construção da interface
- **Vite**: Ferramenta de build e desenvolvimento
- **React Router DOM**: Roteamento entre páginas
- **Axios**: Cliente HTTP para requisições à API
- **Tailwind CSS**: Framework CSS para estilização
- **shadcn/ui**: Biblioteca de componentes UI
- **Lucide React**: Ícones
- **Vitest**: Framework de testes unitários
- **Testing Library**: Utilitários para testes de componentes React

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js (versão 18 ou superior)
- pnpm (gerenciador de pacotes)

### Passos para executar o projeto

1. **Clone o repositório** (se aplicável):
   ```bash
   git clone <url-do-repositorio>
   cd avaliacao-frontend
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Execute o projeto em modo de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Acesse a aplicação**:
   - Abra o navegador e acesse: `http://localhost:5173`

### Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento
- `npm run build`: Gera a build de produção
- `npm run preview`: Visualiza a build de produção localmente
- `npm run test`: Executa os testes unitários
## 🧪 Testes

O projeto inclui testes unitários abrangentes para:

- **Componentes React**: Dashboard, ListaFilmes, Layout
- **Serviços da API**: Todas as funções de requisição HTTP
- **Funcionalidades**: Navegação, filtros, paginação, busca

Para executar os testes:
```bash
pnpm run test
```

## 🏗️ Estrutura do Projeto

```
src/
├── components/           # Componentes React
│   ├── __tests__/       # Testes dos componentes
│   ├── ui/              # Componentes UI (shadcn/ui)
│   ├── Dashboard.jsx    # Página do dashboard
│   ├── ListaFilmes.jsx  # Página da lista de filmes
│   └── Layout.jsx       # Layout principal com navegação
├── services/            # Serviços e utilitários
│   ├── __tests__/       # Testes dos serviços
│   └── api.js           # Funções para requisições à API
├── test/                # Configurações de teste
│   └── setup.js         # Setup do ambiente de teste
├── App.jsx              # Componente principal da aplicação
├── App.css              # Estilos globais
└── main.jsx             # Ponto de entrada da aplicação
```

## 🌐 API

A aplicação consome dados da API disponível em:
- **Base URL**: `https://challenge.outsera.tech/api/movies`
- **Documentação**: 
  - OpenAPI: `https://challenge.outsera.tech/v3/api-docs`
  - Swagger UI: `https://challenge.outsera.tech/swagger-ui/index.html`

### Endpoints utilizados:
- `GET /yearsWithMultipleWinners` - Anos com múltiplos vencedores
- `GET /studiosWithWinCount` - Estúdios com contagem de vitórias
- `GET /maxMinWinIntervalForProducers` - Intervalos de produtores
- `GET /winnersByYear?year={ano}` - Vencedores por ano
- `GET /?page={page}&size={size}&winner={boolean}&year={year}` - Lista de filmes

## 📱 Responsividade

A aplicação foi desenvolvida com design responsivo, garantindo boa experiência em:
- **Desktop**: Resolução mínima 1024x768
- **Tablet**: Resolução mínima 768x1024

## 🎨 Padrões de Código

- **Nomenclatura**: Variáveis e funções em português conforme solicitado
- **Componentes**: Estrutura funcional com hooks
- **Estilização**: Tailwind CSS com sistema de design consistente
- **Testes**: Cobertura abrangente com mocks apropriados
- **Linting**: ESLint configurado para manter qualidade do código

## 🔧 Configurações Especiais

### Proxy para CORS
O projeto inclui configuração de proxy no Vite para contornar problemas de CORS durante o desenvolvimento:

```javascript
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'https://challenge.outsera.tech',
      changeOrigin: true,
      secure: true,
    }
  }
}
```

### Configuração de Testes
Utiliza Vitest com jsdom para simular ambiente de navegador:

```javascript
// vitest.config.js
test: {
  globals: true,
  environment: 'jsdom',
  setupFiles: './src/test/setup.js',
}
```

## 📄 Licença

Este projeto foi desenvolvido como parte de uma avaliação técnica.

---