import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const PlayerRegister = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        age: '',
        batting_style: 'Right Hand',
        bowling_style: 'Right Arm Fast'
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.password_confirmation) {
            return toast.error("Passwords do not match");
        }

        setLoading(true);
        try {
            await api.post('/player/register', formData);
            toast.success('Registration successful! Please wait for Admin approval.');
            navigate('/player/login');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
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
                    <h2 className="fw-bold">Join the Club</h2>
                    <p className="text-muted">Register as a player and start your journey</p>
                </div>

                <div className="card p-4 border-0 shadow-sm">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label fw-semibold small">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="form-control bg-light border-0"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="col-md-8">
                                <label className="form-label fw-semibold small">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    className="form-control bg-light border-0"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label fw-semibold small">Age</label>
                                <input
                                    type="number"
                                    required
                                    className="form-control bg-light border-0"
                                    placeholder="22"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">Batting Style</label>
                                <select
                                    className="form-select bg-light border-0"
                                    value={formData.batting_style}
                                    onChange={(e) => setFormData({ ...formData, batting_style: e.target.value })}
                                >
                                    <option>Right Hand</option>
                                    <option>Left Hand</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">Bowling Style</label>
                                <select
                                    className="form-select bg-light border-0"
                                    value={formData.bowling_style}
                                    onChange={(e) => setFormData({ ...formData, bowling_style: e.target.value })}
                                >
                                    <option>Right Arm Fast</option>
                                    <option>Right Arm Spin</option>
                                    <option>Left Arm Fast</option>
                                    <option>Left Arm Spin</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">Password</label>
                                <input
                                    type="password"
                                    required
                                    className="form-control bg-light border-0"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">Confirm Password</label>
                                <input
                                    type="password"
                                    required
                                    className="form-control bg-light border-0"
                                    value={formData.password_confirmation}
                                    onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-sm mt-4"
                        >
                            {loading ? <span className="spinner-border spinner-border-sm"></span> : 'Register Player'}
                        </button>

                        <p className="text-center mt-4 mb-0 small text-muted">
                            Already have an account? <Link to="/player/login" className="text-primary fw-bold text-decoration-none">Sign In</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PlayerRegister;
