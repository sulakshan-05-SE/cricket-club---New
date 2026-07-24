import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const PublicLayout = () => {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <main className="flex-shrink-0">
                <Outlet />
            </main>
            <footer className="footer mt-auto py-5 bg-dark text-white">
                <div className="container">
                    <div className="row g-4 text-center text-md-start">
                        <div className="col-md-4">
                            <h5 className="fw-bold mb-3">Cricket Club</h5>
                            <p className="text-secondary">Excellence on the field, unity in the club. Join us in celebrating the spirit of cricket.</p>
                        </div>
                        <div className="col-md-4">
                            <h5 className="fw-bold mb-3">Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><a href="/" className="text-secondary text-decoration-none hover-white">Home</a></li>
                                <li><a href="/matches" className="text-secondary text-decoration-none">Matches</a></li>
                                <li><a href="/news" className="text-secondary text-decoration-none">News</a></li>
                            </ul>
                        </div>
                        <div className="col-md-4">
                            <h5 className="fw-bold mb-3">Follow Us</h5>
                            <div className="d-flex justify-content-center justify-content-md-start gap-3 fs-4">
                                <i className="bi bi-facebook"></i>
                                <i className="bi bi-twitter-x"></i>
                                <i className="bi bi-instagram"></i>
                            </div>
                        </div>
                    </div>
                    <hr className="my-4 border-secondary" />
                    <div className="text-center text-secondary small">
                        &copy; 2026 Cricket Club Management System. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
