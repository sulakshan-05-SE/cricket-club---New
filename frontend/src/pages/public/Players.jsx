import { useState, useEffect } from 'react';
import api from '../../api/axios';

const Players = () => {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPlayers = async () => {
            try {
                const res = await api.get('/players');
                setPlayers(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchPlayers();
    }, []);

    if (loading) return (
        <div className="container text-center py-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Scouting our talent...</p>
        </div>
    );

    return (
        <div className="container py-5">
            <header className="mb-5 text-center">
                <h1 className="display-4 fw-bold">Our Professional Team</h1>
                <p className="lead text-muted">The core of our club. Meet the players driving us to glory.</p>
                <div className="mx-auto bg-primary rounded" style={{ height: '4px', width: '60px' }}></div>
            </header>

            <div className="row g-4">
                {players.length > 0 ? players.map((p) => (
                    <div key={p.id} className="col-md-6 col-lg-4">
                        <div className="card h-100 player-card border-0 shadow-sm overflow-hidden rounded-4 transition-all hover-shadow">
                            <div className="position-relative bg-light" style={{ height: '320px' }}>
                                {p.player?.image ? (
                                    <img src={`http://localhost:8000/storage/${p.player.image}`} alt={p.name} className="w-100 h-100 object-fit-cover" />
                                ) : (
                                    <div className="w-100 h-100 d-flex flex-column align-items-center justify-content-center">
                                        <i className="bi bi-person-fill text-secondary opacity-25" style={{ fontSize: '120px' }}></i>
                                    </div>
                                )}
                                <div className="position-absolute top-0 end-0 p-3">
                                    <span className="badge bg-primary rounded-pill px-3 py-2 shadow-sm">{p.player?.role_type || 'Player'}</span>
                                </div>
                                <div className="position-absolute bottom-0 start-0 p-3 bg-dark text-white w-100 bg-opacity-75 backdrop-blur">
                                    {p.player?.caption && <div className="badge bg-warning text-dark mb-1 small fw-bold px-2">{p.player.caption}</div>}
                                    <h4 className="mb-0 fw-bold">{p.name}</h4>
                                    <div className="small opacity-75"><i className="bi bi-geo-alt-fill me-1"></i>{p.player?.address || 'City Cricket Ground'}</div>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-3 text-center mb-4">
                                    <div className="col-4 border-end">
                                        <div className="small text-muted text-uppercase fw-bold" style={{ fontSize: '10px' }}>Matches</div>
                                        <div className="fw-bold fs-5 text-primary">{p.player?.matches_played || 0}</div>
                                    </div>
                                    <div className="col-4 border-end">
                                        <div className="small text-muted text-uppercase fw-bold" style={{ fontSize: '10px' }}>Runs</div>
                                        <div className="fw-bold fs-5 text-primary">{p.player?.runs || 0}</div>
                                    </div>
                                    <div className="col-4">
                                        <div className="small text-muted text-uppercase fw-bold" style={{ fontSize: '10px' }}>Wickets</div>
                                        <div className="fw-bold fs-5 text-primary">{p.player?.wickets || 0}</div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h6 className="fw-bold small text-uppercase text-muted border-bottom pb-2 mb-3">Last 3 Match Results</h6>
                                    {p.player?.scores && p.player.scores.length > 0 ? (
                                        <div className="d-flex flex-column gap-2">
                                            {p.player.scores.map((s, idx) => (
                                                <div key={idx} className="bg-light p-2 rounded-3 border-start border-3 border-primary d-flex justify-content-between align-items-center">
                                                    <div className="small text-truncate w-75" title={s.cricket_match?.team_one + ' vs ' + s.cricket_match?.team_two}>
                                                        <span className="fw-bold">{s.cricket_match?.team_one}</span> vs <span className="fw-bold">{s.cricket_match?.team_two}</span>
                                                    </div>
                                                    <div className="badge bg-white text-dark border small">
                                                        {s.runs} R / {s.wickets} W
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-2 small text-muted fst-italic">No match data available yet.</div>
                                    )}
                                </div>

                                <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                                    <div className="small">
                                        <span className="text-muted text-uppercase fw-bold" style={{ fontSize: '10px' }}>Style:</span>
                                        <div className="fw-medium">{p.player?.batting_style}</div>
                                    </div>
                                    <div className="text-end small">
                                        <span className="text-muted text-uppercase fw-bold" style={{ fontSize: '10px' }}>Bowling:</span>
                                        <div className="fw-medium">{p.player?.bowling_style || 'N/A'}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-12 text-center py-5">
                        <div className="alert alert-info py-5 rounded-4 shadow-sm border-0">
                            <i className="bi bi-people-fill fs-1 opacity-25 d-block mb-3"></i>
                            No approved players to display at the moment.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Players;
