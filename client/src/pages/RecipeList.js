import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const RecipeList = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getRecipes()
            .then(data => {
                setRecipes(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="page">Loading recipes...</div>;

    return (
        <div className="page">
            <h1 style={{ marginBottom: '2rem' }}>All Recipes</h1>

            <div className="grid">
                {recipes.map(recipe => (
                    <Link to={`/recipes/${recipe.id}`} key={recipe.id} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <img src={recipe.image_url || 'https://placehold.co/600x400'} alt={recipe.title} className="card-img" />
                        <div className="card-content">
                            <h3>{recipe.title}</h3>
                            <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {recipe.description.substring(0, 100)}...
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span className="badge">{recipe.base_servings} Servings</span>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>View &rarr;</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RecipeList;
