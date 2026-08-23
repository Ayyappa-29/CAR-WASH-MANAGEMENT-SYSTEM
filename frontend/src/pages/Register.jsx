import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import '../styles/Register.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
        role: 'user',
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        // Clear error for this field
        setErrors({
            ...errors,
            [e.target.name]: '',
        });
    };

    const validate = () => {
        const newErrors = {};
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobilePattern = /^\d{10}$/;

        if (formData.name.length < 3) {
            newErrors.name = 'Name must be at least 3 characters long.';
        }
        if (!emailPattern.test(formData.email)) {
            newErrors.email = 'Enter a valid email address.';
        }
        if (!mobilePattern.test(formData.mobile)) {
            newErrors.mobile = 'Enter a valid 10-digit mobile number.';
        }
        if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters long.';
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const response = await api.post('/auth/register', formData);

            if (response.data.success) {
                alert('Registration successful!');
                navigate('/');
            } else {
                if (response.data.error.toLowerCase().includes('email')) {
                    setErrors({ email: response.data.error });
                } else {
                    alert(response.data.error);
                }
            }
        } catch (error) {
            const errorMsg = error.response?.data?.error || 'Network error. Please check if the backend server is running.';
            if (errorMsg.toLowerCase().includes('email')) {
                setErrors({ email: errorMsg });
            } else {
                alert(errorMsg);
            }
        }
    };

    return (
        <div className="register-container">
            <div className="register-box">
                <h2>Create an Account</h2>
                <form onSubmit={handleSubmit}>
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    {errors.name && <div className="error">{errors.name}</div>}

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    {errors.email && <div className="error">{errors.email}</div>}

                    <label>Mobile Number</label>
                    <input
                        type="text"
                        name="mobile"
                        placeholder="Enter your mobile number"
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                    />
                    {errors.mobile && <div className="error">{errors.mobile}</div>}

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    {errors.password && <div className="error">{errors.password}</div>}

                    <label style={{ marginTop: '15px' }}>Register as</label>
                    <div className="role-selection">
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="role"
                                value="user"
                                checked={formData.role === 'user'}
                                onChange={handleChange}
                            />
                            <span>👤 User (I want to book services)</span>
                        </label>
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="role"
                                value="official"
                                checked={formData.role === 'official'}
                                onChange={handleChange}
                            />
                            <span>🔧 Official (I am an admin/staff)</span>
                        </label>
                    </div>

                    <button type="submit">Register</button>
                </form>
                <Link to="/" className="login-link">
                    Already have an account? → Login
                </Link>
            </div>
        </div>
    );
};

export default Register;
