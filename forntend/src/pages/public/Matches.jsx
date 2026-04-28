import { useState, useEffect } from 'react';
import api from '../../api/axios';

const Matches = () => {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const res = await api.get('/matches');
                setMatches(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchMatches();
    }, []);

    if (loading) return (
        <div className="container text-center py-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    return (
        <div className="container py-5">
            <div className="row mb-5">
                <div className="col-lg-6">
                    <h1 className="display-4 fw-bold">Match Schedules</h1>
                    <p className="lead text-muted">Don't miss a single ball. Follow our journey across various locations.</p>
                </div>
            </div>

            <div className="row g-4">
                {matches.length > 0 ? matches.map((match) => (
                    <div key={match.id} className="col-lg-6">
                        <div className="card h-100 border-0 shadow-sm overflow-hidden">
                            <div className="row g-0">
                                <div className="col-md-4 bg-light d-flex flex-column align-items-center justify-content-center p-0 overflow-hidden">
                                    {match.image ? (
                                        <img src={`http://localhost:8000/storage/${match.image}`} alt="Match" className="w-100 h-100 object-fit-cover" />
                                    ) : (
                                        <div className="py-4 text-center">
                                            <div className="text-primary display-6 fw-bold">{new Date(match.match_date).getDate()}</div>
                                            <div className="text-uppercase fw-bold opacity-50">{new Date(match.match_date).toLocaleString('default', { month: 'short' })}</div>
                                            <div className="mt-2 small text-muted">{new Date(match.match_date).getFullYear()}</div>
                                        </div>
                                    )}
                                </div>
                                <div className="col-md-8">
                                    <div className="card-body p-4">
                                        <div className="d-flex justify-content-between mb-2">
                                            <span className="badge rounded-pill bg-primary-subtle text-primary text-uppercase px-3 fw-bold small">{match.status}</span>
                                            <span className="text-muted small"><i className="bi bi-geo-alt me-1"></i>{match.location}</span>
                                        </div>
                                        <h3 className="h4 fw-bold my-4 text-center">
                                            {match.team_one} <span className="text-muted small mx-2">vs</span> {match.team_two}
                                        </h3>
                                        {match.status === 'completed' && match.result && (
                                            <div className="text-center p-3 bg-light rounded-3 border border-dashed border-primary">
                                                <div className="small text-uppercase fw-bold text-muted mb-1">Result</div>
                                                <div className="fw-bold text-primary">{match.result}</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-12 text-center py-5">
                        <div className="alert alert-light border border-dashed py-5">
                            <i className="bi bi-calendar-x fs-1 opacity-25 d-block mb-3"></i>
                            No schedules available at the moment.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Matches;
