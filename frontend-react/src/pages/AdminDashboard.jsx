import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/AdminDashboard.css';

const SERVICE_NAMES = {
    car_wash: 'Car Wash & Detailing',
    oil_change: 'Oil Change & Maintenance',
    engine_diagnostics: 'Engine Diagnostics',
    tire_check: 'Tire Check & Replacement',
    brake_inspection: 'Brake Inspection & Repair',
};

const AdminDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const response = await api.get('/admin/requests');
            if (response.data.success) {
                setRequests(response.data.requests);
            }
        } catch (error) {
            console.error('Error fetching requests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (id) => {
        try {
            const response = await api.put(`/admin/requests/${id}/toggle-status`);
            if (response.data.success) {
                fetchRequests();
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to update status');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this record?')) {
            return;
        }

        try {
            const response = await api.delete(`/admin/requests/${id}`);
            if (response.data.success) {
                fetchRequests();
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to delete request');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('carwash_token');
        localStorage.removeItem('carwash_user');
        localStorage.removeItem('isAdmin');
        navigate('/');
    };

    return (
        <div className="admin-dashboard-container">
            <h2>Welcome, Admin 😄</h2>
            <button className="logout" onClick={handleLogout}>Logout</button>

            {loading && <div className="loading">Loading service requests...</div>}

            {!loading && requests.length === 0 && (
                <div className="no-requests">No service requests today.</div>
            )}

            {!loading && requests.length > 0 && (
                <table className="requests-table">
                    <thead>
                        <tr>
                            <th>User Name</th>
                            <th>Car Number</th>
                            <th>Mobile Number</th>
                            <th>Address</th>
                            <th>Services</th>
                            <th>Total Amount</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.map((request) => (
                            <tr key={request._id}>
                                <td>{request.userName}</td>
                                <td>{request.carNumber}</td>
                                <td>{request.mobileNumber}</td>
                                <td>{request.address}</td>
                                <td>
                                    {request.services.map((s) => SERVICE_NAMES[s] || s).join(', ')}
                                </td>
                                <td>₹{request.totalAmount}</td>
                                <td>{request.status === 'completed' ? '✅ Completed' : ''}</td>
                                <td>
                                    <button
                                        className={request.status === 'completed' ? 'undo-btn' : 'complete-btn'}
                                        onClick={() => handleToggleStatus(request._id)}
                                    >
                                        {request.status === 'completed' ? 'Undo' : 'Complete ✅'}
                                    </button>
                                    <button
                                        className="icon-button"
                                        onClick={() => handleDelete(request._id)}
                                        title="Delete"
                                    >
                                        <i className="fas fa-trash" style={{ color: 'red' }}></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default AdminDashboard;
