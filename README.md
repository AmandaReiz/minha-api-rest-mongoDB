# 🍕 Minha API

Uma API REST moderna para gerenciamento de pizzaria desenvolvida com tecnologias de ponta.

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript assíncrono e event-driven
- **Express.js** - Framework web minimalista e flexível para Node.js
- **MongoDB** - Banco de dados NoSQL orientado a documentos
- **Mongoose** - ODM (Object Document Mapper) para MongoDB com validação de schema

### Padrões e Conceitos
- **Async/Await** - Programação assíncrona moderna
- **API REST** - Arquitetura de API em conformidade com padrões REST
- **ES Modules** - Sintaxe moderna de módulos JavaScript
- **Conectividade com Cloud** - MongoDB Atlas para banco de dados em nuvem

## 📋 Pré-requisitos

- Node.js 16+
- npm ou yarn
- Conta no MongoDB Atlas

## 🔧 Instalação

```bash
# Clone ou acesse o repositório
cd minha-api

# Instale as dependências
npm install
```

## 🌐 Variáveis de Ambiente

Configure suas variáveis de ambiente no arquivo `.env`:

```
MONGODB_URL=sua_conexao_mongodb
PORT=5000
```

## ⚡ Como Executar

```bash
npm start
```

O servidor iniciará em `http://localhost:5000`

## 📝 Endpoints Disponíveis

### GET `/`
Retorna uma mensagem de status da API.

**Resposta:**
```json
{
  "message": "To no AR"
}
```

## 🛠️ Funcionalidades Principais

- ✅ Conexão segura com MongoDB Atlas
- ✅ Servidor Express rodando em porta customizável
- ✅ Tratamento de erros de conexão
- ✅ Estrutura modular e escalável

## 📚 Estrutura do Projeto

```
minha-api/
├── index.js           # Arquivo principal da aplicação
├── package.json       # Dependências do projeto
└── README.md          # Este arquivo
```

## 🔐 Segurança

- Conexão criptografada com MongoDB (SSL/TLS)
- Réplica set para alta disponibilidade
- Autenticação no banco de dados

## 🚧 Próximas Melhorias

- Implementar autenticação JWT
- Adicionar validação de dados com Joi ou Zod
- Criar rotas para CRUD completo
- Adicionar testes unitários e de integração
- Configurar variáveis de ambiente com dotenv
- Implementar middleware de erro
- Adicionar documentação com Swagger

## 📖 Como Contribuir

Sinta-se livre para fazer fork e submeter pull requests.

## 📄 Licença

Este projeto está sob a licença ISC.

---

**Desenvolvido com ❤️ usando Node.js e Express**

```javascript
const mongo_url = process.env.MONGODB_URL
```
