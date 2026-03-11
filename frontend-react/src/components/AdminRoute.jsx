import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
    const { isAuthenticated, user, loading } = useAuth();

    if (loading) {
        return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    // Check if user has admin/official role
    if (user?.role !== 'official' && user?.role !== 'admin') {
        return <Navigate to="/user-dashboard" replace />;
    }

    return children;
};

export default AdminRoute;
