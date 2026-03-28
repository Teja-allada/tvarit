const { pool } = require('../db');

const getAllRecipes = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM recipes ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const getRecipeById = async (req, res) => {
    const { id } = req.params;
    try {
        const recipeResult = await pool.query('SELECT * FROM recipes WHERE id = $1', [id]);
        if (recipeResult.rows.length === 0) {
            return res.status(404).json({ error: 'Recipe not found' });
        }

        const ingredientsResult = await pool.query(
            `SELECT i.id, i.name, i.unit, i.cost_per_unit, ri.quantity_per_serving 
             FROM recipe_ingredients ri 
             JOIN ingredients i ON ri.ingredient_id = i.id 
             WHERE ri.recipe_id = $1`,
            [id]
        );

        const recipe = recipeResult.rows[0];
        recipe.ingredients = ingredientsResult.rows;

        res.json(recipe);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { getAllRecipes, getRecipeById };
