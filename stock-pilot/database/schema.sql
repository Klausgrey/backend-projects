-- Active: 1795603082584@@127.0.0.1@5432@stock_pilot
create DATABASE stock_pilot

drop schema public cascade;

select column_name
from information_schema.columns
where
    table_name = 'users';

create schema public;

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    first_name VARCHAR(150) NOT NULL,
    last_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    phone_number VARCHAR(15) not NULL,
    role VARCHAR(10) NOT NULL DEFAULT 'staff',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT check_user_role CHECK (role IN ('admin', 'staff'))
);

drop table users;

alter table users add phone_number VARCHAR(15)

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN not null DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    name VARCHAR(150) NOT NULL,
    category_id UUID NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
    -- sku VARCHAR(100) NOT NULL UNIQUE, -- product unique identifier
    description TEXT,
    brand VARCHAR(100),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- price NUMERIC(12, 2) NOT NULL,
-- stock_quantity INT NOT NULL DEFAULT 0,
-- low_stock_threshold INT NOT NULL DEFAULT 5,
-- is_active BOOLEAN NOT NULL DEFAULT TRUE,
---
-- CONSTRAINT check_product_price CHECK (price >= 0),
-- CONSTRAINT check_stock_quantity CHECK (stock_quantity >= 0),
-- CONSTRAINT check_low_stock_threshold CHECK (low_stock_threshold >= 0),


create table product_variants (
    id uuid primary key default gen_random_uuid (),
    product_id uuid not null REFERENCES products (id),
    sku VARCHAR(100) NOT NULL UNIQUE, -- product unique identifier
    attributes jsonb not null default '{}'::jsonb,
    cost_price numeric(12, 2) not null check (cost_price >= 0),
    stock_quantity INT NOT NULL DEFAULT 0 check (stock_quantity >= 0),
    selling_price numeric(12, 2) not null check (selling_price >= 0),
    reorder_level integer not null default 0 check (reorder_level >= 0),
    is_active boolean not null default true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    constraint unique_product_variant_atrribute unique (product_id, attributes)
)

-- create index unique_product_variant_attribute unique on product_variants (product_id, attributes)

create new column
CREATE TABLE IF NOT EXISTS suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_suppliers (
    product_id UUID NOT NULL REFERENCES products (id),
    supplier_id UUID NOT NULL REFERENCES suppliers (id),
    PRIMARY KEY (product_id, supplier_id)
);

CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    first_name VARCHAR(150) NOT NULL,
    last_name VARCHAR(150) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    customer_id UUID REFERENCES customers (id),
    created_by UUID NOT NULL REFERENCES users (id),
    total_amount NUMERIC(12, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'completed',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    cancelled_at TIMESTAMPTZ,
    ----
    CONSTRAINT check_sale_amount CHECK (total_amount >= 0),
    CONSTRAINT check_sale_status CHECK (
        status IN ('completed', 'cancelled')
    )
);

CREATE TABLE IF NOT EXISTS sale_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    sale_id UUID NOT NULL REFERENCES sales (id),
    product_id UUID NOT NULL REFERENCES products (id),
    quantity INT NOT NULL,
    unit_price NUMERIC(12, 2) NOT NULL,
    subtotal NUMERIC(12, 2) NOT NULL,
    CONSTRAINT check_sale_quantity CHECK (quantity > 0),
    CONSTRAINT check_unit_price CHECK (unit_price >= 0),
    CONSTRAINT check_subtotal CHECK (subtotal >= 0),
    CONSTRAINT unique_sale_product UNIQUE (sale_id, product_id)
);

CREATE TABLE IF NOT EXISTS stock_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    variant_id UUID NOT NULL REFERENCES product_variants (id),
    performed_by UUID NOT NULL REFERENCES users (id),
    sale_item_id UUID REFERENCES sale_items (id),
    supplier_id UUID REFERENCES suppliers (id),
    movement_type VARCHAR(20) NOT NULL,
    quantity_change INT NOT NULL,
    reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT check_movement_type CHECK (
        movement_type IN (
            'initial',
            'restock',
            'sale',
            'adjustment',
            'cancellation'
        )
    ),
    CONSTRAINT check_quantity_change CHECK (quantity_change != 0)
);

create sequence product_sku_sequence start with 1

-- select
--     id,
--     first_name,
--     last_name,
--     email,
--     role,
--     is_active,
--     created_at
-- from users
-- where
--     role = 'staff'
-- order by created_at desc