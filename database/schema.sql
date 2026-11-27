-- Esquema do banco de dados (Supabase / PostgreSQL)
-- Execute no SQL Editor do Supabase.
-- Ajuste os nomes/tipos caso suas tabelas já existam com outra estrutura.

create table if not exists categories (
    id            bigint generated always as identity primary key,
    name          text        not null,
    description   text,
    icon          text,
    display_order integer     not null default 0,
    active        boolean     not null default true,
    created_at    timestamptz not null default now()
);

create table if not exists products (
    id            bigint generated always as identity primary key,
    category_id   bigint        not null references categories (id),
    name          text          not null,
    description   text,
    price         numeric(10,2) not null check (price >= 0),
    active        boolean       not null default true,
    created_at    timestamptz   not null default now()
);

create index if not exists idx_products_category_id on products (category_id);

-- Dados de exemplo (opcional)
insert into categories (name, description, icon, display_order) values
    ('Pizzas',     'Pizzas tradicionais, especiais e sabores da casa.', 'pizza', 1),
    ('Bebidas',    'Refrigerantes, sucos, águas e outras bebidas para acompanhar a pizza.', 'cup', 2),
    ('Sobremesas', 'Opções doces para finalizar a refeição, como pizzas doces e sobremesas.', 'cake', 3);

insert into products (category_id, name, description, price) values
    (1, 'Pizza Margherita', 'Molho de tomate, mussarela, tomate e manjericão fresco.', 39.90),
    (1, 'Pizza Calabresa',  'Molho de tomate, mussarela, calabresa fatiada e cebola.', 42.90),
    (2, 'Coca-Cola 2L',     'Refrigerante Coca-Cola em garrafa de 2 litros.', 12.00),
    (3, 'Pizza de Chocolate', 'Pizza doce com chocolate cremoso e granulado.', 36.90);
