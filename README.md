# Restaurant Ordering System

API REST de um sistema de pedidos para restaurante (pizzaria), desenvolvida na disciplina de **Desenvolvimento Back-End** do curso de Engenharia de Software (4P – Turma B).

Atualmente a API gerencia **categorias** e **produtos** do cardápio, com persistência no **Supabase** (PostgreSQL).

## Tecnologias

- Node.js (versão 22 ou superior recomendada, por usar `--env-file`)
- TypeScript
- Express 5
- Supabase (`@supabase/supabase-js`)
- tsx (execução em desenvolvimento)

## Estrutura do projeto

```
src/
├── app.ts                  # Configuração do Express e das rotas
├── server.ts               # Inicialização do servidor
├── config/supabase.ts      # Cliente do Supabase
├── routes/                 # Definição das rotas
├── controller/             # Recebem a requisição e devolvem a resposta
├── models/                 # Acesso ao banco de dados
└── utils/                  # Validação de dados e utilitários HTTP
database/
└── schema.sql              # Script de criação das tabelas
```

## Pré-requisitos

- Node.js 22+ e npm
- Um projeto no [Supabase](https://supabase.com)

## Instalação e configuração

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/matthewrpereira/restaurant-ordering-system-sjp-b.git
   cd restaurant-ordering-system-sjp-b
   npm install
   ```

2. Crie o arquivo `.env` a partir do exemplo e preencha com os dados do seu projeto Supabase:

   ```bash
   cp .env.example .env
   ```

   | Variável              | Descrição                                          |
   |-----------------------|----------------------------------------------------|
   | `SUPABASE_URL`        | URL do projeto (Project Settings > API)            |
   | `SUPABASE_SECRET_KEY` | Chave secreta (service role) do projeto            |
   | `PORT`                | Porta da API (opcional, padrão `3000`)             |

   > **Nunca** envie o arquivo `.env` para o repositório. Ele já está no `.gitignore`.

3. No **SQL Editor** do Supabase, execute o conteúdo de `database/schema.sql` para criar as tabelas (e inserir dados de exemplo).

## Como executar

| Comando         | Descrição                                          |
|-----------------|----------------------------------------------------|
| `npm run dev`   | Modo desenvolvimento, com recarga automática       |
| `npm run build` | Compila o TypeScript para a pasta `dist/`          |
| `npm start`     | Executa a versão compilada (rode `build` antes)    |

A API ficará disponível em `http://localhost:3000`.

## Endpoints

### Raiz

| Método | Rota | Descrição            |
|--------|------|----------------------|
| GET    | `/`  | Informações da API   |

### Categorias (`/categories`)

| Método | Rota                          | Descrição                                   |
|--------|-------------------------------|---------------------------------------------|
| GET    | `/categories`                 | Lista todas as categorias                   |
| GET    | `/categories/search/:keyword` | Busca por nome ou descrição                 |
| GET    | `/categories/:id`             | Busca uma categoria pelo ID                 |
| POST   | `/categories`                 | Cria uma categoria                          |
| PUT    | `/categories/:id`             | Atualiza uma categoria (campos parciais)    |
| DELETE | `/categories/:id`             | Remove uma categoria                        |

Exemplo de corpo (`POST /categories`):

```json
{
  "name": "Pizzas",
  "description": "Pizzas tradicionais e especiais.",
  "icon": "pizza",
  "display_order": 1,
  "active": true
}
```

Somente `name` é obrigatório na criação.

### Produtos (`/products`)

| Método | Rota                        | Descrição                                   |
|--------|-----------------------------|---------------------------------------------|
| GET    | `/products`                 | Lista todos os produtos                     |
| GET    | `/products/search/:keyword` | Busca por nome ou descrição                 |
| GET    | `/products/:id`             | Busca um produto pelo ID                    |
| POST   | `/products`                 | Cria um produto                             |
| PUT    | `/products/:id`             | Atualiza um produto (campos parciais)       |
| DELETE | `/products/:id`             | Remove um produto                           |

Exemplo de corpo (`POST /products`):

```json
{
  "category_id": 1,
  "name": "Pizza Margherita",
  "description": "Molho de tomate, mussarela, tomate e manjericão fresco.",
  "price": 39.9,
  "active": true
}
```

`category_id`, `name` e `price` são obrigatórios na criação.

### Códigos de resposta

| Código | Significado                                                      |
|--------|------------------------------------------------------------------|
| 200    | Sucesso                                                          |
| 201    | Registro criado                                                  |
| 400    | Dados ou ID inválidos                                            |
| 404    | Registro ou rota não encontrada                                  |
| 409    | Conflito (ex.: remover categoria que possui produtos)            |
| 500    | Erro interno                                                     |

## Autor

Mateus R. Pereira
