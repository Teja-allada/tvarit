import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
    const { cart, totalCost, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleOrder = async (e) => {
        e.preventDefault();
        if (!user) {
            alert('Please login to checkout');
            navigate('/login');
            return;
        }

        setLoading(true);
        try {
            await api.createOrder(cart);
            clearCart();
            alert('Order placed successfully!');
            navigate('/orders');
        } catch (err) {
            console.error(err);
            alert('Failed to place order: ' + (err.error || err.message || JSON.stringify(err)));
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) return <div className="page">Cart is empty</div>;

    return (
        <div className="page" style={{ maxWidth: '600px' }}>
            <h1>Checkout</h1>
            <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px' }}>
                <h2>Payment Details</h2>
                <form onSubmit={handleOrder}>
                    <div className="form-group">
                        <label>Shipping Address</label>
                        <input type="text" className="form-input" required placeholder="123 Tasty St" />
                    </div>
                    <div className="form-group">
                        <label>Card Number (Mock)</label>
                        <input type="text" className="form-input" required placeholder="0000 0000 0000 0000" />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Expiry</label>
                            <input type="text" className="form-input" required placeholder="MM/YY" />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>CVV</label>
                            <input type="text" className="form-input" required placeholder="123" />
                        </div>
                    </div>

                    <div style={{ marginTop: '2rem', borderTop: '1px solid #444', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Total: ₹{totalCost.toFixed(2)}</span>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Processing...' : 'Place Order'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
