# 🚀 Backend Node.js + TypeScript + Sequelize + PostgreSQL + Docker

Este repositório contém a base completa para iniciar uma API moderna, escalável e pronta para produção usando o ecossistema Node.js.

---

# 📌 Tecnologias incluídas
- **Node.js + TypeScript**
- **Express**
- **Sequelize ORM**
- **PostgreSQL**
- **Migrations com sequelize-cli**
- **Autenticação JWT (login, registro e rota protegida)**
- **Docker + Docker Compose**
- Estrutura modular e organizada

---

# 📁 Estrutura do Projeto
```
meu-backend/
├── src/
│   ├── config/
│   ├── database/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── app.ts
├── migrations/
├── Dockerfile
├── docker-compose.yml
├── .sequelizerc
├── .env
└── README.md
```

---

# 🔧 Requisitos
- Node.js **18+**
- Docker + Docker Compose (opcional, mas recomendado)

---

# ▶️ Como Rodar o Projeto

## **1. Instalar dependências**
```bash
npm install
```

## **2. Configurar variáveis de ambiente**
Crie um arquivo `.env`:
```
DB_HOST=postgres
DB_USER=postgres
DB_PASS=postgres
DB_NAME=meubanco
DB_PORT=5432
PORT=3000
JWT_SECRET=chave_super_secreta
```

## **3. Subir com Docker (opcional, recomendado)**
```bash
docker-compose up -d
```

## **4. Rodar migrations**
```bash
npx sequelize db:migrate
```

## **5. Iniciar o servidor em modo desenvolvimento**
```bash
npm run dev
```

---

# 🔌 Rotas da API

## **POST /register** — Criar usuário
Body:
```json
{
  "name": "Brayan",
  "email": "brayan@example.com",
  "password": "123456"
}
```

## **POST /login** — Gerar token JWT
Body:
```json
{
  "email": "brayan@example.com",
  "password": "123456"
}
```
Retorno:
```json
{
  "token": "..."
}
```

## **GET /profile** — Rota protegida
Headers:
```
Authorization: Bearer <token>
```

---

# 🐳 Docker
## Criar imagem
```bash
docker build -t meu-backend .
```

## Rodar container
```bash
docker run -p 3000:3000 meu-backend
```

---

# 🛠️ Scripts úteis
```
npm run dev   → inicia em modo desenvolvimento
tsc            → compila o TypeScript
npm start      → inicia o servidor compilado
```

---

# 📄 Licença
MIT — livre para uso e modificação.

---

# ✨ Autor
Projeto gerado automaticamente via ChatGPT para **Brayan**.

