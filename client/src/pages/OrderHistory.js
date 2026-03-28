import React, { useEffect, useState } from 'react';
import { api } from '../api';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getUserOrders()
            .then(data => {
                setOrders(data);
                setLoading(false);
            })
            .catch(err => setLoading(false));
    }, []);

    if (loading) return <div className="page">Loading orders...</div>;

    return (
        <div className="page">
            <h1>Your Orders</h1>
            {orders.length === 0 ? (
                <p>No orders yet.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {orders.map(order => (
                        <div key={order.id} style={{ background: 'var(--card-bg)', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                            <div>
                                <h3>Order #{order.id.slice(0, 8)}</h3>
                                <p style={{ color: '#aaa' }}>{new Date(order.created_at).toLocaleDateString()}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>₹{order.total_cost}</div>
                                <span className="badge" style={{ backgroundColor: order.status === 'Pending' ? '#ffe66d' : '#4ecdc4', color: '#333' }}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
