import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold text-primary d-flex align-items-center gap-2" to="/">
                    <i className="bi bi-trophy-fill"></i>
                    <span>Cricket<span className="text-dark">Club</span></span>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center gap-2">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/players">Players</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/matches">Matches</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/news">News</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About</Link>
                        </li>
                        {user ? (
                            <>
                                <li className="nav-item">
                                    <Link className="btn btn-primary px-4 rounded-pill" to={user.role === 'admin' ? '/admin/dashboard' : '/player/dashboard'}>
                                        Dashboard
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <button onClick={handleLogout} className="btn btn-link text-danger nav-link">
                                        <i className="bi bi-box-arrow-right fs-5"></i>
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link className="btn btn-outline-primary rounded-pill px-4" to="/auth">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="btn btn-primary rounded-pill px-4" to="/auth?type=admin">Admin</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
