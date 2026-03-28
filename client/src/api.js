const BASE_URL = 'http://localhost:5001/api';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
    };
};

export const api = {
    // Auth
    login: async (email, password) => {
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    register: async (name, email, password) => {
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    // Recipes
    getRecipes: async () => {
        const res = await fetch(`${BASE_URL}/recipes`, { headers: getHeaders() });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    getRecipeById: async (id) => {
        const res = await fetch(`${BASE_URL}/recipes/${id}`, { headers: getHeaders() });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    // Orders
    createOrder: async (items) => {
        const res = await fetch(`${BASE_URL}/orders`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ items }),
        });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    getUserOrders: async () => {
        const res = await fetch(`${BASE_URL}/orders`, { headers: getHeaders() });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    // Chat
    chat: async (message, context) => {
        const res = await fetch(`${BASE_URL}/chat`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ message, context }),
        });
        if (!res.ok) throw await res.json();
        return res.json();
    },
};
