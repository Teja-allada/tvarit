require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { pool } = require('./db');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes (to be imported)
const authRoutes = require('./routes/auth');
const recipeRoutes = require('./routes/recipes');
app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
const orderRoutes = require('./routes/orders');
const chatRoutes = require('./routes/chat');
app.use('/api/orders', orderRoutes);
app.use('/api/chat', chatRoutes);

// Health Check
app.get('/', (req, res) => {
    res.send('Smart Ingredient Delivery System API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    // Test DB connection
    pool.query('SELECT NOW()', (err, res) => {
        if (err) {
            console.error('Database connection error:', err);
        } else {
            console.log('Database connected:', res.rows[0].now);
        }
    });
});
