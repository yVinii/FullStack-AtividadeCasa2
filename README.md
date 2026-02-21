# 📘 Gestor Financeiro Pessoal API

## 📌 Sobre o Projeto

API REST desenvolvida em **Node.js** com **MongoDB** para controle financeiro pessoal.

A aplicação permite registrar receitas e despesas, organizando por categoria, tipo e data, além de possibilitar filtros e cálculo automático de saldo.

---

## 🚀 Tecnologias Utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- cors

---

## 🎯 Funcionalidades

- Registrar movimentações financeiras (entradas e saídas)
- Listar movimentações
- Filtrar por categoria
- Filtrar por tipo (entrada ou saída)
- Filtrar por período
- Calcular saldo total

---

## ⚙️ Configuração do Projeto

### 1️⃣ Clonar o repositório

```bash
git clone <url-do-repositorio>
cd nome-do-projeto
```

### 2️⃣ Instalar as dependências

```bash
npm install
```

### 3️⃣ Criar o arquivo .env

```bash
PORT=3000
MONGO_URI=mongodb://localhost:27017/gestor-financeiro (MongoDB Local)
MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/gestor-financeiro (MongoDB Atlas)
```

### 4️⃣ Executar o Projeto

```bash
npm start
ou
npm run dev
```

---

## 🧠 Objetivo do Projeto

- Desenvolver uma API REST para controle financeiro pessoal aplicando os seguintes conceitos:
- Estruturação de API com Express
- Integração com MongoDB
- Modelagem de dados com Mongoose
- Uso de variáveis de ambiente com dotenv
- Organização e boas práticas em projetos Node.js

---
