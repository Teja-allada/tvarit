const { pool } = require('../db');

const createOrder = async (req, res) => {
    const { items } = req.body; // items: [{ ingredient_id, quantity, name, cost_per_unit }]
    const userId = req.user.id;

    if (!items || items.length === 0) {
        return res.status(400).json({ error: 'Order must contain items' });
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        let totalCost = 0;
        const orderItemsData = [];

        // Validate items and calculate cost
        for (const item of items) {
            let price = 0;
            let ingId = item.ingredient_id;

            if (ingId) {
                // Standard Ingredient
                const ingredientResult = await client.query('SELECT * FROM ingredients WHERE id = $1', [ingId]);
                if (ingredientResult.rows.length === 0) {
                    throw new Error(`Ingredient ${ingId} not found`);
                }
                const ingredient = ingredientResult.rows[0];
                price = Number(ingredient.cost_per_unit);

                // Update inventory
                await client.query('UPDATE ingredients SET inventory_count = inventory_count - $1 WHERE id = $2', [item.quantity, ingId]);
            } else {
                // Custom Item (no ID)
                // Use provided cost (which might be 0)
                price = Number(item.cost_per_unit || 0);
            }

            // Validate numbers
            let qty = Number(item.quantity);
            if (isNaN(qty) || qty <= 0) {
                // Fallback or error? Let's error to be safe, or skip.
                throw new Error(`Invalid quantity for item ${item.name || item.ingredient_id}`);
            }
            if (isNaN(price)) price = 0;

            const cost = price * qty;
            totalCost += cost;

            orderItemsData.push({
                ingredient_id: ingId,
                name: item.name || 'Custom Item',
                quantity: qty,
                price_at_purchase: price
            });
        }

        // Create Order
        const orderResult = await client.query(
            'INSERT INTO orders (user_id, total_cost, status) VALUES ($1, $2, $3) RETURNING id',
            [userId, totalCost, 'Pending']
        );
        const orderId = orderResult.rows[0].id;

        // Create Order Items
        for (const data of orderItemsData) {
            await client.query(
                'INSERT INTO order_items (order_id, ingredient_id, name, quantity, price_at_purchase) VALUES ($1, $2, $3, $4, $5)',
                [orderId, data.ingredient_id, data.name, data.quantity, data.price_at_purchase]
            );
        }

        await client.query('COMMIT');
        res.status(201).json({ message: 'Order created successfully', orderId, totalCost });

    } catch (err) {
        await client.query('ROLLBACK');
        console.error(err);
        res.status(500).json({ error: err.message || 'Server error' });
    } finally {
        client.release();
    }
};

const getUserOrders = async (req, res) => {
    const userId = req.user.id;
    try {
        const result = await pool.query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { createOrder, getUserOrders };
