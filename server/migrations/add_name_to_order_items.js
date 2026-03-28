const { pool } = require('../db');

const migrate = async () => {
    try {
        console.log('Adding name column to order_items...');
        await pool.query('ALTER TABLE order_items ADD COLUMN IF NOT EXISTS name VARCHAR(255)');
        console.log('Migration successful');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

migrate();
