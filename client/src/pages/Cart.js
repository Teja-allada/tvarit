import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2 } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, totalCost, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="page" style={{ textAlign: 'center' }}>
                <h1>Your Cart is Empty</h1>
                <p>Go find some delicious recipes!</p>
                <Link to="/recipes" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>Browse Recipes</Link>
            </div>
        );
    }

    return (
        <div className="page">
            <h1>Shopping Cart</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div style={{ background: 'var(--card-bg)', borderRadius: '12px', padding: '1rem' }}>
                    {cart.map((item, idx) => (
                        <div key={`${item.ingredient_id}-${idx}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #333' }}>
                            <div>
                                <h3 style={{ margin: 0 }}>{item.name}</h3>
                                <p style={{ color: '#aaa', margin: 0 }}>{item.quantity.toFixed(2)} {item.unit} x ₹{item.cost_per_unit}/unit</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontWeight: 'bold' }}>₹{(item.quantity * item.cost_per_unit).toFixed(2)}</span>
                                <button onClick={() => removeFromCart(item.ingredient_id)} style={{ background: 'none', border: 'none', color: '#ff6b6b', cursor: 'pointer' }}>
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                    <button onClick={clearCart} style={{ marginTop: '1rem', background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', textDecoration: 'underline' }}>
                        Clear Cart
                    </button>
                </div>

                <div style={{ background: 'var(--card-bg)', borderRadius: '12px', padding: '2rem', height: 'fit-content' }}>
                    <h2>Order Summary</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.2rem' }}>
                        <span>Total:</span>
                        <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>₹{totalCost.toFixed(2)}</span>
                    </div>
                    <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center' }}>
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
