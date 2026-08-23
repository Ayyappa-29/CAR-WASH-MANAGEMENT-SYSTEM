import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../styles/Orders.css';

const SERVICE_NAMES = {
    car_wash: 'Car Wash & Detailing',
    oil_change: 'Oil Change & Maintenance',
    engine_diagnostics: 'Engine Diagnostics',
    tire_check: 'Tire Check & Replacement',
    brake_inspection: 'Brake Inspection & Repair',
};

const Orders = () => {
    const { user, logout } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/services/my-orders');
            if (response.data.success) {
                setOrders(response.data.orders);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="orders-container">
            <div className="top-bar">
                <Link to="/home" className="back-button">← Back to Home</Link>
                <button className="logout" onClick={logout}>🚪 Logout</button>
            </div>

            <h1>Your Orders, {user?.name || 'User'}!</h1>

            {loading && <div className="loading">Loading orders...</div>}

            {!loading && orders.length === 0 && (
                <div className="no-orders">No orders found.</div>
            )}

            {!loading && orders.length > 0 && (
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Car Number</th>
                            <th>Mobile</th>
                            <th>Address</th>
                            <th>Services</th>
                            <th>Total Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td>{order.carNumber}</td>
                                <td>{order.mobileNumber}</td>
                                <td>{order.address}</td>
                                <td>
                                    {order.services.map((s) => SERVICE_NAMES[s] || s).join(', ')}
                                </td>
                                <td>₹{order.totalAmount}</td>
                                <td className={order.status === 'completed' ? 'status-completed' : 'status-pending'}>
                                    {order.status === 'completed' ? '✅ Completed' : '⏳ Pending'}
                                </td>
                                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Orders;
