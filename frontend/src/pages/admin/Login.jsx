import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const AdminLogin = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.post('/admin/login', credentials);
            login(response.data, 'admin');
            toast.success('Admin authenticated successfully');
            navigate('/admin/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5 d-flex align-items-center justify-content-center min-vh-100">
            <div className="w-100" style={{ maxWidth: '400px' }}>
                <div className="text-center mb-5">
                    <Link to="/" className="text-decoration-none text-muted small mb-4 d-inline-block">
                        <i className="bi bi-arrow-left me-1"></i> Back to Website
                    </Link>
                    <div className="bg-primary bg-opacity-10 p-3 rounded-4 d-inline-block mb-3">
                        <i className="bi bi-shield-lock-fill fs-1 text-primary"></i>
                    </div>
                    <h2 className="fw-bold">Admin Portal</h2>
                    <p className="text-muted">Enter your secure credentials to continue</p>
                </div>

                <div className="card p-4 border-0 shadow-sm">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Email Address</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-0"><i className="bi bi-envelope text-muted"></i></span>
                                <input
                                    type="email"
                                    required
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="admin@cricket.com"
                                    value={credentials.email}
                                    onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold small">Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-0"><i className="bi bi-lock text-muted"></i></span>
                                <input
                                    type="password"
                                    required
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="••••••••"
                                    value={credentials.password}
                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-sm"
                        >
                            {loading ? (
                                <span className="spinner-border spinner-border-sm me-2"></span>
                            ) : 'Sign In Now'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
