import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../styles/Home.css';

const SERVICE_PRICES = {
    car_wash: 1500,
    oil_change: 500,
    engine_diagnostics: 600,
    tire_check: 300,
    brake_inspection: 200,
};

const UserDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        carNumber: '',
        mobileNumber: '',
        address: '',
    });
    const [selectedServices, setSelectedServices] = useState([]);
    const [errors, setErrors] = useState({});
    const [totalAmount, setTotalAmount] = useState(0);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleServiceChange = (service) => {
        let newServices;
        if (selectedServices.includes(service)) {
            newServices = selectedServices.filter((s) => s !== service);
        } else {
            newServices = [...selectedServices, service];
        }
        setSelectedServices(newServices);

        // Calculate total
        const total = newServices.reduce((sum, s) => sum + SERVICE_PRICES[s], 0);
        setTotalAmount(total);
    };

    const validate = () => {
        const newErrors = {};
        const carPattern = /^[A-Z0-9]{5,}$/;
        const mobilePattern = /^\d{10}$/;

        if (!carPattern.test(formData.carNumber.toUpperCase())) {
            newErrors.carNumber = 'Car number must contain letters and digits.';
        }
        if (!mobilePattern.test(formData.mobileNumber)) {
            newErrors.mobileNumber = 'Mobile must be exactly 10 digits.';
        }
        if (!formData.address.trim()) {
            newErrors.address = 'Address is required.';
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

        if (selectedServices.length === 0) {
            alert('Please select at least one service.');
            return;
        }

        try {
            const response = await api.post('/services/book', {
                carNumber: formData.carNumber.toUpperCase(),
                mobileNumber: formData.mobileNumber,
                address: formData.address,
                services: selectedServices,
                totalAmount,
            });

            if (response.data.success) {
                alert('Service booking created successfully!');
                // Reset form
                setFormData({ carNumber: '', mobileNumber: '', address: '' });
                setSelectedServices([]);
                setTotalAmount(0);
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Network error');
        }
    };

    return (
        <div className="home-container">
            <div className="top-bar">
                <Link to="/orders" className="orders-button">View Orders</Link>
                <button className="logout" onClick={logout}>🚪 Logout</button>
            </div>

            <div className="main-container">
                <div className="container">
                    <div className="marquee-wrapper">
                        <div className="marquee-text">
                            👋 Welcome, {user?.name || 'User'}!
                        </div>
                    </div>

                    <h2>🚗 Our Car Services</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="input-row">
                            <div>
                                <input
                                    type="text"
                                    name="carNumber"
                                    placeholder="Car Number"
                                    value={formData.carNumber}
                                    onChange={handleInputChange}
                                    required
                                />
                                {errors.carNumber && <div className="error">{errors.carNumber}</div>}
                            </div>

                            <div>
                                <input
                                    type="text"
                                    name="mobileNumber"
                                    placeholder="10-Digit Mobile Number"
                                    value={formData.mobileNumber}
                                    onChange={handleInputChange}
                                    required
                                />
                                {errors.mobileNumber && <div className="error">{errors.mobileNumber}</div>}
                            </div>

                            <div>
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="Your Address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                />
                                {errors.address && <div className="error">{errors.address}</div>}
                            </div>
                        </div>

                        <ul>
                            <li>
                                <span className="service">🚿 Car Wash & Detailing</span>
                                <div className="checkbox-container">
                                    <input
                                        type="checkbox"
                                        checked={selectedServices.includes('car_wash')}
                                        onChange={() => handleServiceChange('car_wash')}
                                    />
                                </div>
                            </li>
                            <li>
                                <span className="service">🛢 Oil Change & Maintenance</span>
                                <div className="checkbox-container">
                                    <input
                                        type="checkbox"
                                        checked={selectedServices.includes('oil_change')}
                                        onChange={() => handleServiceChange('oil_change')}
                                    />
                                </div>
                            </li>
                            <li>
                                <span className="service">🔧 Engine Diagnostics</span>
                                <div className="checkbox-container">
                                    <input
                                        type="checkbox"
                                        checked={selectedServices.includes('engine_diagnostics')}
                                        onChange={() => handleServiceChange('engine_diagnostics')}
                                    />
                                </div>
                            </li>
                            <li>
                                <span className="service">🚘 Tire Check & Replacement</span>
                                <div className="checkbox-container">
                                    <input
                                        type="checkbox"
                                        checked={selectedServices.includes('tire_check')}
                                        onChange={() => handleServiceChange('tire_check')}
                                    />
                                </div>
                            </li>
                            <li>
                                <span className="service">🛠 Brake Inspection & Repair</span>
                                <div className="checkbox-container">
                                    <input
                                        type="checkbox"
                                        checked={selectedServices.includes('brake_inspection')}
                                        onChange={() => handleServiceChange('brake_inspection')}
                                    />
                                </div>
                            </li>
                        </ul>

                        <div className="payment-container">
                            <div className="total-amount">
                                <h3>Total: <span id="total-amount">₹{totalAmount.toFixed(2)}</span></h3>
                            </div>
                            <button type="submit">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
