const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');

router.get('/', recipeController.getAllRecipes);
router.get('/:id', recipeController.getRecipeById);

// Optional: Search endpoint could be added here or handled via query params in getAllRecipes

module.exports = router;
