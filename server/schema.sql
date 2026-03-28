-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Recipes Table
CREATE TABLE recipes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    steps JSONB NOT NULL, -- Array of strings for steps
    base_servings INT NOT NULL DEFAULT 2,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ingredients Table
CREATE TABLE ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    unit VARCHAR(50) NOT NULL, -- e.g., 'grams', 'cups', 'pcs'
    cost_per_unit DECIMAL(10, 2) NOT NULL,
    inventory_count DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Recipe Ingredients Junction Table
CREATE TABLE recipe_ingredients (
    recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
    ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
    quantity_per_serving DECIMAL(10, 2) NOT NULL,
    PRIMARY KEY (recipe_id, ingredient_id)
);

-- Orders Table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    total_cost DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending', -- Pending, Processing, Shipped, Delivered
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order Items Table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    ingredient_id UUID REFERENCES ingredients(id),
    name VARCHAR(255),
    quantity DECIMAL(10, 2) NOT NULL,
    price_at_purchase DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Data (Optional, can be removed in production)
INSERT INTO ingredients (name, unit, cost_per_unit, inventory_count) VALUES
('Tomato', 'pcs', 0.50, 100),
('Onion', 'pcs', 0.30, 200),
('Chicken Breast', 'grams', 0.02, 5000), -- $20 per kg -> 0.02 per gram
('Rice', 'cup', 0.80, 500),
('Garlic', 'clove', 0.10, 300);

INSERT INTO recipes (title, description, steps, base_servings, image_url) VALUES
('Chicken Curry', 'A delicious standard chicken curry.', '["Chop onions and garlic", "Sauté in oil", "Add chicken and spices", "Simmer for 20 mins"]', 2, 'https://placehold.co/600x400?text=Chicken+Curry');

-- Link ingredients to recipe (IDs would be dynamic in real app, but for seed we assume order)
-- This part is tricky in raw SQL without knowing UUIDs. 
-- In a real migration script we would select IDs. 
-- For now, we will rely on app logic to populate recipes fully or use a more complex seed script if needed.
