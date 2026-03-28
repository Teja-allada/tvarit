import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            setCart(JSON.parse(storedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item) => {
        setCart((prev) => {
            const existing = prev.find((i) => {
                if (i.ingredient_id && item.ingredient_id) {
                    return i.ingredient_id === item.ingredient_id;
                }
                // If ID is missing (custom item), check name
                return !i.ingredient_id && !item.ingredient_id && i.name === item.name;
            });

            if (existing) {
                return prev.map((i) => {
                    const match = (i.ingredient_id && item.ingredient_id && i.ingredient_id === item.ingredient_id) ||
                        (!i.ingredient_id && !item.ingredient_id && i.name === item.name);

                    return match
                        ? { ...i, quantity: i.quantity + item.quantity }
                        : i;
                });
            }
            return [...prev, item];
        });
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.ingredient_id !== id));
    };

    const clearCart = () => setCart([]);

    const totalCost = cart.reduce((acc, item) => acc + item.cost_per_unit * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalCost }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
