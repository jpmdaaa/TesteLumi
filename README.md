# Lumi Invoices Platform

Repositorio organizado em duas aplicacoes separadas:

- `backend/`: API NestJS + Prisma + OpenAI
- `frontend/`: Dashboard React + Vite + Tailwind

## Estrutura

```text
.
|- backend/
|  |- src/
|  |- prisma/
|  |- package.json
|  |- docker-compose.yml
|  `- README e configs da API
`- frontend/
   |- src/
   |- public/
   `- package.json
```

## Backend

### Setup

```bash
cd backend
npm install
```

### Rodar com PostgreSQL (Docker)

```bash
cd backend
docker compose up -d
npm run prisma:generate:pg
npm run prisma:migrate:pg -- --name init
npm run start:dev
```

### Rodar sem Docker (SQLite local)

```bash
cd backend
npm run dev:sqlite
```

### Swagger

Com a API rodando:

- `http://localhost:3000/docs`

### Variaveis de ambiente (backend/.env)

Exemplo PostgreSQL:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/lumi"
OPENAI_API_KEY="sua-chave"
OPENAI_MODEL="gpt-4.1"
PORT=3000
```

Exemplo SQLite:

```env
DATABASE_URL="file:./prisma/dev.db"
OPENAI_API_KEY="sua-chave"
OPENAI_MODEL="gpt-4.1"
PORT=3000
```

## Frontend

### Setup

```bash
cd frontend
npm install
```

### Rodar

```bash
cd frontend
npm run dev
```

- URL local: `http://localhost:5173`
- API esperada: `http://localhost:3000`

Variavel opcional (`frontend/.env`):

```env
VITE_API_URL="http://localhost:3000"
```

## Testes (backend)

```bash
cd backend
npm test
```

## Entrega do teste

O escopo principal do desafio (backend + integracao com IA) esta em `backend/`.
O frontend foi implementado como extra de demonstracao.