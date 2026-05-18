# 🍽️ Receitas Web

> Interface web para o sistema de gerenciamento de receitas culinárias — construída com Vue 3, TypeScript e Pinia.

[![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat-square&logo=vue.js)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Pinia](https://img.shields.io/badge/Pinia-3.x-yellow?style=flat-square&logo=pinia)](https://pinia.vuejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue?style=flat-square&logo=docker)](https://www.docker.com/)

---

## 📖 Sobre o Projeto

O **Receitas Web** é o frontend da aplicação de gerenciamento de receitas culinárias. Permite que usuários se cadastrem, façam login e gerenciem suas receitas com uma interface limpa e responsiva.

**Pilares técnicos:**

- Vue 3 com Composition API & `<script setup>`
- Gerenciamento de estado com Pinia
- Roteamento com Vue Router 5 (modo history)
- Comunicação com a API via Axios
- Autenticação JWT com guards de rota
- Docker para ambiente isolado e reproduzível

---

## ✨ Funcionalidades

| Funcionalidade  | Descrição                                 |
| --------------- | ----------------------------------------- |
| 🔐 Autenticação | Cadastro e login com persistência via JWT |
| 🍽️ Receitas     | Listagem, criação, edição e exclusão      |
| 🔍 Busca        | Filtro por nome e categoria               |
| 📄 Detalhe      | Visualização completa da receita          |
| 🐳 Docker       | Ambiente isolado com Docker Compose       |

---

## 🚀 Início Rápido

### Pré-requisitos

- [Node.js](https://nodejs.org/) `^20.19.0` ou `>=22.12.0`
- [PNPM](https://pnpm.io/)
- [Docker](https://www.docker.com/products/docker-desktop/) _(recomendado)_
- **API rodando** — o frontend depende do [Receitas API](https://github.com/BrunoRobMaia/Receitas-API)

> ⚠️ Certifique-se de que a API está no ar antes de rodar o frontend.

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/BrunoRobMaia/Receitas-WEB.git
cd receitas-web

# 2. Instale as dependências
pnpm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
```

---

## 🐳 Opção 1 — Docker (Recomendado)

### 1. Configure o `.env`

```dotenv
VITE_API_URL=http://localhost:3000
```

> `VITE_API_URL` deve apontar para onde a API está rodando. Se estiver usando o Docker Compose da API, use `http://localhost:3000`.

### 2. Suba o container

```bash
pnpm docker:build   # gera a imagem (necessário na primeira vez ou após mudanças)
pnpm docker:up      # sobe o container em background
```

### 3. Acesse

```
http://localhost:8080
```

### Comandos úteis

```bash
pnpm docker:down    # derruba o container
pnpm docker:build   # reconstrói a imagem do zero (--no-cache)
```

---

## 💻 Opção 2 — Execução Local

```bash
# 1. Instale as dependências (caso ainda não tenha feito)
pnpm install

# 2. Inicie o servidor de desenvolvimento
pnpm dev
```

Acesse em `http://localhost:5173`.

---

## ⚙️ Configuração

### Variáveis de Ambiente (`.env`)

| Variável       | Descrição                   | Exemplo                 |
| -------------- | --------------------------- | ----------------------- |
| `VITE_API_URL` | URL base da API de receitas | `http://localhost:3000` |

> ⚠️ **Importante:** variáveis do Vite são injetadas em **tempo de build**, não em runtime. Qualquer alteração no `.env` exige recompilar (`pnpm build` ou `pnpm docker:build`).

### Arquivo `.env.example`

```dotenv
VITE_API_URL=http://localhost:3000
```
