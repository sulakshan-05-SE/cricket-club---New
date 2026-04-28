import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';

const AuthPage = () => {
    // Mode can be: 'player-login', 'admin-login', 'player-register'
    const [mode, setMode] = useState('player-login');
    const [credentials, setCredentials] = useState({ 
        name: '', email: '', phone: '', address: '', password: '', password_confirmation: '', age: '', playing_role: '' 
    });
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Check query params if available to set mode
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const type = queryParams.get('type');
        if (type === 'admin') setMode('admin-login');
        else if (type === 'register') setMode('player-register');
        else setMode('player-login'); // Default
    }, [location]);

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            if (mode === 'player-login') {
                const response = await api.post('/player/login', { email: credentials.email, password: credentials.password });
                login(response.data, 'player');
                toast.success('Welcome back, Player!');
                navigate('/player/dashboard');
            } else if (mode === 'admin-login') {
                const response = await api.post('/admin/login', { email: credentials.email, password: credentials.password });
                login(response.data, 'admin');
                toast.success('Admin authenticated successfully');
                navigate('/admin/dashboard');
            } else if (mode === 'player-register') {
                // Ensure passwords match for registration
                if (credentials.password !== credentials.password_confirmation) {
                    toast.error('Passwords do not match');
                    setLoading(false);
                    return;
                }
                const response = await api.post('/player/register', credentials);
                toast.success('Registration successful. You can now login.');
                setMode('player-login');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Authentication failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5 d-flex align-items-center justify-content-center min-vh-100">
            <div className="w-100" style={{ maxWidth: '500px' }}>
                <div className="text-center mb-4">
                    <Link to="/" className="text-decoration-none text-muted small mb-3 d-inline-block">
                        <i className="bi bi-arrow-left me-1"></i> Back to Website
                    </Link>
                    <div className={`p-3 rounded-4 d-inline-block mb-3 ${mode === 'admin-login' ? 'bg-primary bg-opacity-10' : 'bg-success bg-opacity-10'}`}>
                        {mode === 'admin-login' ? (
                            <i className="bi bi-shield-lock-fill fs-1 text-primary"></i>
                        ) : (
                            <i className="bi bi-person-badge-fill fs-1 text-success"></i>
                        )}
                    </div>
                    <h2 className="fw-bold">
                        {mode === 'admin-login' ? 'Admin Portal' : mode === 'player-login' ? 'Player Portal' : 'Join Our Club'}
                    </h2>
                    <p className="text-muted">
                        {mode === 'player-register' ? 'Register to manage your profile and matches' : 'Access your dashboard'}
                    </p>
                </div>

                {/* Tabs to toggle modes */}
                <div className="d-flex justify-content-center mb-4 gap-2">
                    <button 
                        className={`btn ${mode === 'player-login' ? 'btn-success' : 'btn-outline-secondary'}`}
                        onClick={() => setMode('player-login')}
                    >
                        Player Login
                    </button>
                    <button 
                        className={`btn ${mode === 'admin-login' ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => setMode('admin-login')}
                    >
                        Admin Login
                    </button>
                    <button 
                        className={`btn ${mode === 'player-register' ? 'btn-dark' : 'btn-outline-secondary'}`}
                        onClick={() => setMode('player-register')}
                    >
                        Register
                    </button>
                </div>

                <div className="card p-4 border-0 shadow-sm">
                    <form onSubmit={handleSubmit}>
                        {mode === 'player-register' && (
                            <>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small">Full Name</label>
                                    <input type="text" name="name" required className="form-control bg-light border-0 py-2" value={credentials.name} onChange={handleChange} />
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold small">Phone</label>
                                        <input type="text" name="phone" required className="form-control bg-light border-0 py-2" value={credentials.phone} onChange={handleChange} />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold small">Age</label>
                                        <input type="number" name="age" className="form-control bg-light border-0 py-2" value={credentials.age} onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small">Address</label>
                                    <input type="text" name="address" className="form-control bg-light border-0 py-2" value={credentials.address} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small">Playing Role</label>
                                    <select name="playing_role" required className="form-control bg-light border-0 py-2" value={credentials.playing_role} onChange={handleChange}>
                                        <option value="">Select Role</option>
                                        <option value="Batsman">Batsman</option>
                                        <option value="Bowler">Bowler</option>
                                        <option value="All Rounder">All Rounder</option>
                                        <option value="Wicket Keeper">Wicket Keeper</option>
                                    </select>
                                </div>
                            </>
                        )}

                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Email Address</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-0"><i className="bi bi-envelope text-muted"></i></span>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="your@email.com"
                                    value={credentials.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-0"><i className="bi bi-lock text-muted"></i></span>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="••••••••"
                                    value={credentials.password}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {mode === 'player-register' && (
                            <div className="mb-4">
                                <label className="form-label fw-semibold small">Confirm Password</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-0"><i className="bi bi-lock text-muted"></i></span>
                                    <input
                                        type="password"
                                        name="password_confirmation"
                                        required
                                        className="form-control bg-light border-0 py-2"
                                        placeholder="••••••••"
                                        value={credentials.password_confirmation}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`btn w-100 py-3 rounded-3 fw-bold shadow-sm ${mode === 'admin-login' ? 'btn-primary' : mode === 'player-register' ? 'btn-dark' : 'btn-success'}`}
                        >
                            {loading ? (
                                <span className="spinner-border spinner-border-sm me-2"></span>
                            ) : mode === 'player-register' ? 'Reigster Now' : 'Sign In'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
