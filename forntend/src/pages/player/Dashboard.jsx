import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const PlayerDashboard = () => {
    const { user, logout, login } = useAuth(); // login to update local state
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [assignments, setAssignments] = useState([]);
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchStats();
        fetchAssignments();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/player/stats');
            setStats(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    const fetchAssignments = async () => {
        try {
            const res = await api.get('/player/assignments');
            setAssignments(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.target);

        try {
            const res = await api.post('/player/update-profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Profile updated!');
            // Update auth context with new user data
            login({ token: localStorage.getItem('token'), user: res.data.user }, 'player');
            setEditMode(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    const imageUrl = user?.player?.image
        ? `http://localhost:8000/storage/${user.player.image}`
        : null;

    return (
        <div className="container-fluid bg-light min-vh-100 py-4">
            <div className="container">
                <div className="row g-4 mb-4">
                    {/* Header */}
                    <div className="col-12 d-flex justify-content-between align-items-center bg-white p-4 rounded-4 shadow-sm">
                        <div className="d-flex align-items-center gap-3">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt="Profile"
                                    className="rounded-circle object-fit-cover shadow-sm"
                                    style={{ width: '60px', height: '60px', border: '3px solid #eee' }}
                                />
                            ) : (
                                <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold shadow-sm" style={{ width: '60px', height: '60px', fontSize: '24px' }}>
                                    {user?.name?.charAt(0)}
                                </div>
                            )}
                            <div>
                                <h4 className="mb-0 fw-bold">{user?.name}</h4>
                                <span className="badge bg-success-subtle text-success text-uppercase small px-3">Player Portal</span>
                            </div>
                        </div>
                        <div className="d-flex gap-2">
                            <button onClick={() => setEditMode(!editMode)} className="btn btn-primary btn-sm rounded-pill px-4 fw-bold shadow-sm">
                                <i className={`bi bi-${editMode ? 'x-lg' : 'pencil-square'} me-2`}></i> {editMode ? 'Cancel' : 'Edit Profile'}
                            </button>
                            <button onClick={() => { logout(); navigate('/'); }} className="btn btn-outline-danger btn-sm rounded-pill px-4 fw-bold">
                                <i className="bi bi-box-arrow-right me-2"></i> Logout
                            </button>
                        </div>
                    </div>

                    {editMode ? (
                        <div className="col-12">
                            <div className="card border-0 shadow-sm p-4">
                                <h5 className="fw-bold mb-4">Edit Your Profile</h5>
                                <form onSubmit={handleUpdateProfile} className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold">Full Name</label>
                                        <input type="text" name="name" defaultValue={user?.name} required className="form-control bg-light" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label small fw-bold">Age</label>
                                        <input type="number" name="age" defaultValue={user?.player?.age} className="form-control bg-light" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label small fw-bold">Batting Style</label>
                                        <select name="batting_style" defaultValue={user?.player?.batting_style} className="form-select bg-light">
                                            <option>Right Hand</option>
                                            <option>Left Hand</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label small fw-bold">Bowling Style</label>
                                        <select name="bowling_style" defaultValue={user?.player?.bowling_style} className="form-select bg-light">
                                            <option>Right Arm Fast</option>
                                            <option>Right Arm Spin</option>
                                            <option>Left Arm Fast</option>
                                            <option>Left Arm Spin</option>
                                        </select>
                                    </div>
                                    <div className="col-md-5">
                                        <label className="form-label small fw-bold">Profile Image</label>
                                        <input type="file" name="image" className="form-control bg-light" accept="image/*" />
                                    </div>
                                    <div className="col-md-3 d-flex align-items-end">
                                        <button type="submit" disabled={loading} className="btn btn-primary w-100 fw-bold py-2">
                                            {loading ? <span className="spinner-border spinner-border-sm"></span> : 'Save Changes'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Stats Grid */}
                            <div className="col-md-4">
                                <div className="card h-100 border-0 shadow-sm p-4 bg-primary text-white">
                                    <i className="bi bi-trophy fs-1 opacity-50 mb-3"></i>
                                    <h6 className="text-uppercase fw-bold small opacity-75">Career Runs</h6>
                                    <h2 className="display-5 fw-bold mb-0">{stats?.total_runs || 0}</h2>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card h-100 border-0 shadow-sm p-4 bg-dark text-white">
                                    <i className="bi bi-shield-shaded fs-1 opacity-50 mb-3"></i>
                                    <h6 className="text-uppercase fw-bold small opacity-75">Total Wickets</h6>
                                    <h2 className="display-5 fw-bold mb-0">{stats?.total_wickets || 0}</h2>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card h-100 border-0 shadow-sm p-4 bg-white">
                                    <i className="bi bi-calendar-check fs-1 text-primary opacity-50 mb-3"></i>
                                    <h6 className="text-uppercase fw-bold small text-muted">Matches Played</h6>
                                    <h2 className="display-5 fw-bold mb-0 text-dark">{stats?.matches?.length || 0}</h2>
                                </div>
                            </div>

                            {/* Content Area */}
                            <div className="col-lg-8">
                                <div className="d-flex flex-column gap-4 h-100">
                                    <div className="card border-0 shadow-sm">
                                        <div className="card-header bg-white p-4 border-0 d-flex justify-content-between align-items-center">
                                            <h5 className="fw-bold mb-0">Upcoming Match Assignments</h5>
                                            <i className="bi bi-calendar3 text-primary"></i>
                                        </div>
                                        <div className="card-body p-4 pt-0">
                                            <div className="list-group list-group-flush">
                                                {assignments.length > 0 ? assignments.map((match) => (
                                                    <div key={match.id} className="list-group-item px-0 py-3 border-light">
                                                        <div className="d-flex justify-content-between align-items-center">
                                                            <div className="d-flex align-items-center gap-3">
                                                                {match.image && (
                                                                    <img
                                                                        src={`http://localhost:8000/storage/${match.image}`}
                                                                        alt="Match"
                                                                        className="rounded-3 object-fit-cover"
                                                                        style={{ width: '45px', height: '45px' }}
                                                                    />
                                                                )}
                                                                <div>
                                                                    <div className="fw-bold text-dark">{match.team_one} vs {match.team_two}</div>
                                                                    <div className="small text-muted"><i className="bi bi-geo-alt me-1"></i>{match.location}</div>
                                                                </div>
                                                            </div>
                                                            <div className="text-end">
                                                                <div className="fw-bold text-primary">{new Date(match.match_date).toLocaleDateString()}</div>
                                                                <span className="badge bg-success-subtle text-success small rounded-pill">Confirmed</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )) : (
                                                    <div className="text-center py-5 text-muted fst-italic">
                                                        No upcoming assignments at this time.
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Recent Performances */}
                                    <div className="card border-0 shadow-sm">
                                        <div className="card-header bg-white p-4 border-0 d-flex justify-content-between align-items-center">
                                            <h5 className="fw-bold mb-0">Last 3 Match Performances</h5>
                                            <i className="bi bi-activity text-primary"></i>
                                        </div>
                                        <div className="card-body p-4 pt-0">
                                            <div className="list-group list-group-flush">
                                                {stats?.last_3_matches?.length > 0 ? stats.last_3_matches.map((score) => (
                                                    <div key={score.id} className="list-group-item px-0 py-3 border-light">
                                                        <div className="d-flex justify-content-between align-items-center">
                                                            <div className="d-flex align-items-center gap-3">
                                                                <div>
                                                                    <div className="fw-bold text-dark">{score.cricket_match?.team_one} vs {score.cricket_match?.team_two}</div>
                                                                    <div className="small text-muted">{new Date(score.cricket_match?.match_date).toLocaleDateString()}</div>
                                                                </div>
                                                            </div>
                                                            <div className="text-end d-flex gap-3">
                                                                <div>
                                                                    <div className="fw-bold text-primary fs-5">{score.runs}</div>
                                                                    <span className="small text-muted text-uppercase fw-bold">Runs</span>
                                                                </div>
                                                                <div>
                                                                    <div className="fw-bold text-primary fs-5">{score.wickets}</div>
                                                                    <span className="small text-muted text-uppercase fw-bold">Wkts</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )) : (
                                                    <div className="text-center py-5 text-muted fst-italic">
                                                        No recent match performances to display.
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="card border-0 shadow-sm h-100 p-4">
                                    <h5 className="fw-bold mb-4">Player Profile</h5>
                                    {imageUrl && (
                                        <div className="text-center mb-4">
                                            <img src={imageUrl} alt="Profile" className="rounded-4 w-100 shadow-sm object-fit-cover" style={{ maxHeight: '200px' }} />
                                        </div>
                                    )}
                                    <ul className="list-unstyled mb-0">
                                        <li className="mb-4">
                                            <div className="small text-muted text-uppercase fw-bold mb-1">Batting Style</div>
                                            <div className="fw-semibold text-dark">{user?.player?.batting_style || 'Not Set'}</div>
                                        </li>
                                        <li className="mb-4">
                                            <div className="small text-muted text-uppercase fw-bold mb-1">Bowling Style</div>
                                            <div className="fw-semibold text-dark">{user?.player?.bowling_style || 'Not Set'}</div>
                                        </li>
                                        <li className="mb-4">
                                            <div className="small text-muted text-uppercase fw-bold mb-1">Current Age</div>
                                            <div className="fw-semibold text-dark">{user?.player?.age ? `${user.player.age} Years` : 'Not Set'}</div>
                                        </li>
                                        <li>
                                            <div className="small text-muted text-uppercase fw-bold mb-1">Member ID</div>
                                            <div className="fw-semibold text-dark">#CC-{user?.id}2026</div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PlayerDashboard;
