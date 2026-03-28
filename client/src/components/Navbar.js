import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, LogOut, ChefHat, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <ChefHat size={28} /> SmartCook
            </Link>

            <div className="nav-links">
                <Link to="/recipes" className="nav-item">Browse Recipes</Link>

                {user ? (
                    <>
                        <Link to="/cart" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <ShoppingCart size={20} />
                            {cart.length > 0 && <span className="badge">{cart.length}</span>}
                        </Link>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '0.9rem', color: '#aaa' }}>Hi, {user.name}</span>
                            <Link to="/orders" className="nav-item" style={{ fontSize: '0.9rem' }}>My Orders</Link>
                            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>
                                <LogOut size={16} />
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-secondary">Login</Link>
                        <Link to="/register" className="btn btn-primary">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
