import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const Home = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        // Ideally fetch featured recipes, for now just recent
        api.getRecipes().then(setFeatured).catch(err => console.log('Error fetching recipes', err));
    }, []);

    return (
        <div className="page">
            <div className="hero">
                <h1>Cook Like a Pro</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                    Get exact ingredients delivered and cook with our AI Assistant.
                </p>
                <Link to="/recipes" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '0.75rem 2rem' }}>
                    Explore Recipes
                </Link>
            </div>

            <h2>Fresh from the Kitchen</h2>
            <div className="grid">
                {featured.slice(0, 3).map(recipe => (
                    <div key={recipe.id} className="card">
                        <img src={recipe.image_url || 'https://placehold.co/600x400'} alt={recipe.title} className="card-img" />
                        <div className="card-content">
                            <h3>{recipe.title}</h3>
                            <p>{recipe.description}</p>
                            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span className="badge">{recipe.base_servings} Servings</span>
                                <Link to={`/recipes/${recipe.id}`} className="btn btn-secondary">Cook This</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
