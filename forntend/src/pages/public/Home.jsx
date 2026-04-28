import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const Home = () => {
    const [data, setData] = useState({ latest_news: [], upcoming_matches: [] });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/home-data');
                setData(response.data);
            } catch (error) {
                console.error("Error fetching home data", error);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="pb-5">
            {/* Hero Section */}
            <section className="hero-section text-center text-md-start">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <h1 className="display-2 fw-bold mb-4">
                                Victory is Earned, <br />
                                <span className="text-primary">Not Given.</span>
                            </h1>
                            <p className="lead mb-5 opacity-75">
                                The official home of the region's most prestigious cricket club. Join our legacy of passion, power, and excellence.
                            </p>
                            <div className="d-flex flex-column flex-sm-row gap-3">
                                <Link to="/players" className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold">View Player Roster</Link>
                                <Link to="/about" className="btn btn-outline-light btn-lg px-5 py-3 rounded-pill fw-bold">Learn More</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="container mt-n5 position-relative z-index-1" style={{ marginTop: '-50px' }}>
                <div className="row g-4">
                    {[
                        { icon: "bi-trophy", label: "Trophies Won", value: "12" },
                        { icon: "bi-shield-check", label: "Years of Legacy", value: "25+" },
                        { icon: "bi-calendar-event", label: "Matches Played", value: "1500+" },
                        { icon: "bi-star-fill", label: "Top Rank", value: "#1" }
                    ].map((stat, i) => (
                        <div key={i} className="col-sm-6 col-lg-3">
                            <div className="card h-100 p-4 text-center border-0 shadow-sm">
                                <i className={`bi ${stat.icon} fs-1 text-primary mb-3`}></i>
                                <h3 className="fw-bold mb-1">{stat.value}</h3>
                                <p className="text-muted mb-0 small text-uppercase fw-semibold">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Upcoming Matches */}
            <section className="container mt-5 pt-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold">Upcoming Matches</h2>
                    <Link to="/matches" className="text-primary text-decoration-none fw-semibold">
                        View All <i className="bi bi-arrow-right"></i>
                    </Link>
                </div>
                <div className="row g-4">
                    {data.upcoming_matches.length > 0 ? data.upcoming_matches.map((match) => (
                        <div key={match.id} className="col-md-4">
                            <div className="card h-100 border-start border-4 border-primary shadow-sm hover-up">
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <span className="text-muted small">{new Date(match.match_date).toLocaleDateString()}</span>
                                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill">{match.status}</span>
                                    </div>
                                    <div className="text-center my-4">
                                        <div className="fw-bold fs-5">{match.team_one}</div>
                                        <div className="text-muted small my-2">vs</div>
                                        <div className="fw-bold fs-5">{match.team_two}</div>
                                    </div>
                                    <div className="mt-4 pt-3 border-top d-flex align-items-center gap-2 text-muted small">
                                        <i className="bi bi-geo-alt"></i>
                                        {match.location}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="col-12 text-center py-5">
                            <p className="text-muted">No upcoming matches at the moment.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Latest News */}
            <section className="container mt-5 pt-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold">Latest Club News</h2>
                    <Link to="/news" className="text-primary text-decoration-none fw-semibold">
                        View All News <i className="bi bi-arrow-right"></i>
                    </Link>
                </div>
                <div className="row g-4">
                    {data.latest_news.length > 0 ? data.latest_news.map((n) => (
                        <div key={n.id} className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm overflow-hidden">
                                <div className="bg-light" style={{ height: '180px' }}>
                                    {n.image ? (
                                        <img src={`http://localhost:8000/storage/${n.image}`} alt={n.title} className="w-100 h-100 object-fit-cover" />
                                    ) : (
                                        <div className="w-100 h-100 d-flex align-items-center justify-content-center">
                                            <i className="bi bi-newspaper fs-1 text-muted opacity-25"></i>
                                        </div>
                                    )}
                                </div>
                                <div className="card-body p-4">
                                    <h5 className="fw-bold mb-3">{n.title}</h5>
                                    <p className="text-secondary small mb-0 line-clamp-2">{n.description}</p>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="col-12 text-center py-5">
                            <p className="text-muted">Stay tuned for the latest updates!</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
