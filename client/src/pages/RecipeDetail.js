import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';
import { Plus, Minus, ShoppingCart } from 'lucide-react';

const RecipeDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [recipe, setRecipe] = useState(null);
    const [servings, setServings] = useState(2);
    const [loading, setLoading] = useState(true);
    const [removedIngredients, setRemovedIngredients] = useState(new Set());

    // Advanced Customization State
    const [overriddenQuantities, setOverriddenQuantities] = useState({});
    const [extraIngredients, setExtraIngredients] = useState([]);
    const [newIngName, setNewIngName] = useState('');
    const [newIngQty, setNewIngQty] = useState('');
    const [newIngUnit, setNewIngUnit] = useState('pcs');
    // const [newIngCost, setNewIngCost] = useState('');

    // Scaling Logic Helpers
    const smartRound = (quantity, unit) => {
        const val = parseFloat(quantity);
        if (isNaN(val)) return 0;

        const lowerUnit = (unit || '').toLowerCase();

        // 1. Discrete/Whole Units (e.g. pcs, pack, bunch, tbsp, tsp, clove)
        if (['pcs', 'pack', 'packet', 'bag', 'bunch', 'tbsp', 'tsp', 'clove', 'cloves', 'slice', 'pinch'].some(u => lowerUnit.includes(u))) {
            // Round to nearest integer. 1.02 -> 1, 1.98 -> 2. min 1
            const rounded = Math.round(val);
            return Math.max(1, rounded);
        }

        // 2. Grams -> Nearest 10g (min 10)
        if (lowerUnit === 'grams' || lowerUnit === 'g') {
            const rounded = Math.round(val / 10) * 10;
            return Math.max(10, rounded);
        }

        // 3. ml -> Nearest 10ml (min 10)
        if (lowerUnit === 'ml') {
            const rounded = Math.round(val / 10) * 10;
            return Math.max(10, rounded);
        }

        // 4. Cups -> Nearest 0.25 (min 0.25)
        if (lowerUnit.includes('cup')) {
            const rounded = Math.round(val * 4) / 4;
            return Math.max(0.25, rounded);
        }

        // 5. Default/KG -> 2 decimals
        return Number(val.toFixed(2));
    };

    // Helper to calculate ingredient display quantity
    const getIngredientQuantity = (ing) => {
        const defaultQty = ing.quantity_per_serving * servings;

        // Check if override exists. Overrides are user inputs, so we respect them 
        // BUT for display/cost we generally want to treat them as numbers.
        // If override exists, use it. If not, use scaled default.
        const rawQty = overriddenQuantities[ing.id] !== undefined ? parseFloat(overriddenQuantities[ing.id]) : defaultQty;

        // Apply rounding to the final result of scaling
        // If user manually overrode, we assume they know what they are doing, OR we can force round.
        // The prompt says "Do NOT display floating point values".
        // Let's applying rounding to the final derived quantity.
        return smartRound(rawQty, ing.unit);
    };

    useEffect(() => {
        api.getRecipeById(id)
            .then(data => {
                setRecipe(data);
                setServings(data.base_servings);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    // Update Chat Context
    useEffect(() => {
        if (!recipe) return;

        const context = {
            page: 'RecipeDetail',
            recipeId: recipe.id,
            recipeTitle: recipe.title,
            servings,
            ingredients: [
                ...recipe.ingredients
                    .filter(ing => !removedIngredients.has(ing.id))
                    .map(ing => ({
                        name: ing.name,
                        quantity: getIngredientQuantity(ing),
                        unit: ing.unit
                    })),
                ...extraIngredients
            ]
        };
        localStorage.setItem('chatContext', JSON.stringify(context));
    }, [recipe, servings, removedIngredients, overriddenQuantities, extraIngredients]);

    if (loading) return <div className="page">Loading...</div>;
    if (!recipe) return <div className="page">Recipe not found</div>;

    // Handlers
    const toggleIngredient = (id) => {
        const next = new Set(removedIngredients);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setRemovedIngredients(next);
    };

    const handleQuantityAdjustment = (id, delta, unit, currentVal) => {
        let step = 1;
        if (unit === 'grams' || unit === 'ml') step = 50;
        if (unit === 'kg') step = 0.1;

        const newValue = Math.max(0, (parseFloat(currentVal) + (delta * step)).toFixed(2));
        setOverriddenQuantities(prev => ({ ...prev, [id]: newValue }));
    };

    const handleQuantityOverride = (id, value) => {
        setOverriddenQuantities(prev => ({ ...prev, [id]: value }));
    };

    const addExtraIngredient = () => {
        if (!newIngName || !newIngQty) return;

        const qty = parseFloat(newIngQty);
        if (isNaN(qty) || qty <= 0) {
            alert("Please enter a valid quantity");
            return;
        }

        setExtraIngredients(prev => [...prev, {
            id: `custom-${Date.now()}`,
            name: newIngName,
            quantity: parseFloat(newIngQty),
            unit: newIngUnit,
            cost_per_unit: 0, // Admin decided price
            isCustom: true
        }]);
        setNewIngName('');
        setNewIngQty('');
        // setNewIngCost('');
    };

    const removeExtraIngredient = (id) => {
        setExtraIngredients(prev => prev.filter(ing => ing.id !== id));
    };

    const handleAddToCart = () => {
        const itemsToAdd = [];

        // Standard
        recipe.ingredients.forEach(ing => {
            if (removedIngredients.has(ing.id)) return;

            const finalQty = getIngredientQuantity(ing);

            itemsToAdd.push({
                ingredient_id: ing.id,
                name: ing.name,
                unit: ing.unit,
                quantity: finalQty,
                cost_per_unit: ing.cost_per_unit
            });
        });

        // Extras
        extraIngredients.forEach(ing => {
            itemsToAdd.push({
                ingredient_id: null,
                name: ing.name,
                unit: ing.unit,
                quantity: ing.quantity,
                cost_per_unit: ing.cost_per_unit
            });
        });

        itemsToAdd.forEach(item => addToCart(item));
        alert(`${itemsToAdd.length} ingredients added to cart!`);
    };

    const totalCost = recipe.ingredients.reduce((acc, ing) => {
        if (removedIngredients.has(ing.id)) return acc;
        const finalQty = getIngredientQuantity(ing);
        return acc + (ing.cost_per_unit * finalQty);
    }, 0);

    return (
        <div className="page" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
            <div>
                <img
                    src={recipe.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80'}
                    alt={recipe.title}
                    style={{
                        width: '100%',
                        height: '400px',
                        objectFit: 'cover',
                        borderRadius: '12px',
                        marginBottom: '2rem'
                    }}
                />

                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{recipe.title}</h1>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem', color: '#ccc' }}>{recipe.description}</p>

                <h2>Instructions</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {recipe.steps.map((step, index) => (
                        <div key={index} style={{ background: '#222', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 'bold', marginRight: '1rem', fontSize: '1.1rem' }}>Step {index + 1}</span>
                            <span style={{ fontSize: '1.05rem' }}>{step}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', height: 'fit-content', position: 'sticky', top: '20px' }}>
                <h2 style={{ borderBottom: '1px solid #444', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Shopping List</h2>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', background: '#0f3460', padding: '1rem', borderRadius: '8px' }}>
                    <span style={{ fontWeight: 'bold' }}>Servings:</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                            onClick={() => setServings(Math.max(1, servings - 1))}
                            className="btn btn-secondary"
                            style={{ padding: '5px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <Minus size={16} />
                        </button>
                        <span style={{ fontSize: '1.4rem', fontWeight: 'bold', width: '40px', textAlign: 'center' }}>{servings}</span>
                        <button
                            onClick={() => setServings(servings + 1)}
                            className="btn btn-secondary"
                            style={{ padding: '5px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                </div>

                <div style={{ marginBottom: '1rem', fontStyle: 'italic', color: '#888', fontSize: '0.9rem' }}>
                    Uncheck to remove. Use +/- to adjust.
                </div>

                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {recipe.ingredients.map(ing => {
                        const finalQty = getIngredientQuantity(ing);
                        const isRemoved = removedIngredients.has(ing.id);

                        return (
                            <li
                                key={ing.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    background: isRemoved ? '#1a1a1a' : '#2a2a2a',
                                    opacity: isRemoved ? 0.5 : 1,
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <input
                                        type="checkbox"
                                        checked={!isRemoved}
                                        onChange={() => toggleIngredient(ing.id)}
                                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                    />
                                    <div style={{ fontWeight: '500' }}>{ing.name}</div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <button
                                        onClick={() => handleQuantityAdjustment(ing.id, -1, ing.unit, finalQty)}
                                        disabled={isRemoved}
                                        className="btn btn-secondary"
                                        style={{ padding: '2px', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        <Minus size={12} />
                                    </button>
                                    <input
                                        type="number"
                                        value={finalQty}
                                        onChange={(e) => handleQuantityOverride(ing.id, e.target.value)}
                                        disabled={isRemoved}
                                        style={{
                                            width: '50px',
                                            padding: '4px',
                                            background: '#111',
                                            border: '1px solid #444',
                                            color: 'white',
                                            borderRadius: '4px',
                                            textAlign: 'center',
                                            fontSize: '0.9rem'
                                        }}
                                    />
                                    <button
                                        onClick={() => handleQuantityAdjustment(ing.id, 1, ing.unit, finalQty)}
                                        disabled={isRemoved}
                                        className="btn btn-secondary"
                                        style={{ padding: '2px', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        <Plus size={12} />
                                    </button>
                                    <span style={{ color: '#aaa', fontSize: '0.9rem', width: '35px' }}>{ing.unit}</span>
                                </div>
                            </li>
                        );
                    })}

                    {/* Extra Ingredients */}
                    {extraIngredients.map(ing => (
                        <li key={ing.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem', background: '#2a2a2a', borderRadius: '8px', borderLeft: '4px solid var(--accent)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <button onClick={() => removeExtraIngredient(ing.id)} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}><Minus size={14} /></button>
                                <span>{ing.name}</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ color: '#fff' }}>{ing.quantity} {ing.unit}</div>
                            </div>
                        </li>
                    ))}
                </ul>

                {/* Add Custom Ingredient Form */}
                <div style={{ marginTop: '1.5rem', background: '#1a1a1a', padding: '1rem', borderRadius: '8px' }}>
                    <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#aaa' }}>Add Extra Item</h4>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <input
                            placeholder="Name"
                            value={newIngName}
                            onChange={e => setNewIngName(e.target.value)}
                            style={{ flex: '2 1 200px', padding: '8px', borderRadius: '4px', border: '1px solid #444', background: '#222', color: 'white' }}
                        />
                        <input
                            placeholder="Qty"
                            type="number"
                            value={newIngQty}
                            onChange={e => setNewIngQty(e.target.value)}
                            style={{ flex: '1 1 80px', padding: '8px', borderRadius: '4px', border: '1px solid #444', background: '#222', color: 'white' }}
                        />
                        <select
                            value={newIngUnit}
                            onChange={e => setNewIngUnit(e.target.value)}
                            style={{ flex: '1 1 80px', padding: '8px', borderRadius: '4px', border: '1px solid #444', background: '#222', color: 'white' }}
                        >
                            <option value="pcs">pcs</option>
                            <option value="grams">g</option>
                            <option value="kg">kg</option>
                            <option value="ml">ml</option>
                            <option value="cups">cups</option>
                            <option value="tbsp">tbsp</option>
                            <option value="tsp">tsp</option>
                        </select>
                        <button onClick={addExtraIngredient} className="btn btn-secondary" style={{ padding: '0 10px' }}>
                            <Plus size={16} />
                        </button>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', borderTop: '2px solid #444', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                        <span>Total:</span>
                        <span style={{ color: 'var(--accent)' }}>₹{totalCost.toFixed(2)}</span>
                    </div>

                    <button onClick={handleAddToCart} className="btn btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '10px', padding: '1rem' }}>
                        <ShoppingCart size={20} /> Add to Cart
                    </button>
                </div>
            </div>
        </div >
    );
};

export default RecipeDetail;
