import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const PlayerLogin = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.post('/player/login', credentials);
            login(response.data, 'player');
            toast.success('Welcome back, Player!');
            navigate('/player/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed. Check credentials or approval status.');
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
                    <div className="bg-success bg-opacity-10 p-3 rounded-4 d-inline-block mb-3">
                        <i className="bi bi-person-badge-fill fs-1 text-success"></i>
                    </div>
                    <h2 className="fw-bold">Player Portal</h2>
                    <p className="text-muted">Access your performance stats and schedules</p>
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
                                    placeholder="your@email.com"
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
                            className="btn btn-success w-100 py-3 rounded-3 fw-bold shadow-sm"
                        >
                            {loading ? (
                                <span className="spinner-border spinner-border-sm me-2"></span>
                            ) : 'Player Sign In'}
                        </button>
                    </form>
                    <p className="text-center mt-4 mb-0 small text-muted">
                        New player? <Link to="/player/register" className="text-success fw-bold text-decoration-none">Create an Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PlayerLogin;
