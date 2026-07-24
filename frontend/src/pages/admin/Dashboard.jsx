import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ total_players: 0, pending_approvals: 0, total_matches: 0, total_news: 0 });
    const [pendingPlayers, setPendingPlayers] = useState([]);
    const [allPlayers, setAllPlayers] = useState([]);
    const [matches, setMatches] = useState([]);
    const [news, setNews] = useState([]);
    const [activeSection, setActiveSection] = useState('overview');
    const [editingItem, setEditingItem] = useState(null); // { type: 'player'|'match'|'news'|'score', data: {} }
    const [showPasswords, setShowPasswords] = useState(false);

    useEffect(() => {
        fetchStats();
        fetchPlayers();
        fetchMatches();
        fetchNews();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/stats');
            setStats(res.data);
        } catch (e) { console.error(e); }
    };

    const fetchPlayers = async () => {
        try {
            const res = await api.get('/admin/players');
            setPendingPlayers(res.data.filter(u => u.status === 'pending'));
            setAllPlayers(res.data);
        } catch (e) { console.error(e); }
    };

    const fetchMatches = async () => {
        try {
            const res = await api.get('/matches');
            setMatches(res.data);
        } catch (e) { console.error(e); }
    };

    const fetchNews = async () => {
        try {
            const res = await api.get('/admin/news');
            setNews(res.data);
        } catch (e) { console.error(e); }
    };

    const handleApprove = async (id) => {
        try {
            await api.post(`/admin/approve-player/${id}`);
            toast.success('Player approved!');
            fetchPlayers();
            fetchStats();
        } catch (e) { toast.error('Failed to approve'); }
    };

    const handleDelete = async (type, id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            const url = type === 'player' ? `/admin/delete-player/${id}` : `/admin/delete-news/${id}`;
            await api.delete(url);
            toast.success(`${type} deleted`);
            if (type === 'player') fetchPlayers();
            else fetchNews();
            fetchStats();
        } catch (e) { toast.error('Failed to delete'); }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        let endpoint = '';
        if (editingItem.type === 'player') endpoint = `/admin/update-player/${editingItem.data.id}`;
        else if (editingItem.type === 'match') endpoint = `/admin/update-match/${editingItem.data.id}`;
        else if (editingItem.type === 'news') endpoint = `/admin/update-news/${editingItem.data.id}`;
        else if (editingItem.type === 'score') endpoint = `/admin/update-score/${editingItem.data.id}`;

        try {
            if (editingItem.type === 'score') {
                const data = Object.fromEntries(formData);
                await api.put(endpoint, data);
            } else {
                await api.post(endpoint, formData);
            }
            toast.success('Updated successfully!');
            setEditingItem(null);
            fetchPlayers();
            fetchMatches();
            fetchNews();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Update failed');
        }
    };

    return (
        <div className="container-fluid">
            <div className="row">
                {/* Sidebar */}
                <div className="col-md-3 col-lg-2 d-md-block bg-white sidebar collapse shadow-sm min-vh-100 p-0">
                    <div className="p-4 border-bottom">
                        <h4 className="fw-bold mb-0 text-primary">Cricket Club</h4>
                    </div>
                    <ul className="nav flex-column p-3 gap-2">
                        {['overview', 'players', 'matches', 'news'].map(section => (
                            <li className="nav-item" key={section}>
                                <button onClick={() => { setActiveSection(section); setEditingItem(null); }} className={`nav-link w-100 text-start rounded-3 text-capitalize transition-all ${activeSection === section ? 'bg-primary text-white shadow' : 'text-dark fw-medium opacity-75 hover-opacity-100'}`}>
                                    <i className={`bi bi-${section === 'overview' ? 'grid-fill' : section === 'players' ? 'people-fill' : section === 'matches' ? 'trophy-fill' : 'megaphone-fill'} me-2`}></i> {section}
                                </button>
                            </li>
                        ))}
                        <li className="nav-item mt-5 border-top pt-4">
                            <button onClick={() => { logout(); navigate('/'); }} className="nav-link w-100 text-start text-danger fw-bold rounded-3">
                                <i className="bi bi-box-arrow-left me-2"></i> Logout
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Main Content */}
                <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4 bg-light">
                    <div className="d-flex justify-content-between align-items-center pt-3 pb-2 mb-4">
                        <h1 className="h3 fw-bold text-dark text-capitalize">{editingItem ? `Edit ${editingItem.type}` : activeSection}</h1>
                        {activeSection === 'players' && (
                            <button onClick={() => setShowPasswords(!showPasswords)} className={`btn btn-sm ${showPasswords ? 'btn-danger' : 'btn-outline-primary'} rounded-pill px-3`}>
                                <i className={`bi bi-eye${showPasswords ? '-slash' : ''} me-2`}></i>
                                {showPasswords ? 'Hide Passwords' : 'Show Passwords'}
                            </button>
                        )}
                    </div>

                    {editingItem ? (
                        <div className="card border-0 shadow-sm p-4 rounded-4">
                            <form onSubmit={handleUpdate} className="row g-4">
                                {editingItem.type === 'player' && (
                                    <>
                                        <div className="col-md-6"><label className="form-label small fw-bold">Full Name</label><input name="name" defaultValue={editingItem.data.name} className="form-control rounded-3" /></div>
                                        <div className="col-md-6"><label className="form-label small fw-bold">Password (Leave blank to keep current)</label><input name="password" type="text" placeholder="New Password" className="form-control rounded-3" /></div>
                                        <div className="col-md-3"><label className="form-label small fw-bold">Age</label><input name="age" defaultValue={editingItem.data.player?.age} className="form-control rounded-3" /></div>
                                        <div className="col-md-3"><label className="form-label small fw-bold">Player Type</label>
                                            <select name="role_type" defaultValue={editingItem.data.player?.role_type} className="form-select rounded-3">
                                                <option value="Batsman">Batsman</option>
                                                <option value="Bowler">Bowler</option>
                                                <option value="All-rounder">All-rounder</option>
                                                <option value="Wicketkeeper">Wicketkeeper</option>
                                                <option value="Captain">Captain</option>
                                            </select>
                                        </div>
                                        <div className="col-md-3"><label className="form-label small fw-bold">Batting</label><select name="batting_style" defaultValue={editingItem.data.player?.batting_style} className="form-select rounded-3"><option>Right Hand</option><option>Left Hand</option></select></div>
                                        <div className="col-md-3"><label className="form-label small fw-bold">Bowling</label><input name="bowling_style" defaultValue={editingItem.data.player?.bowling_style} className="form-control rounded-3" /></div>
                                        <div className="col-md-6"><label className="form-label small fw-bold">Address</label><input name="address" defaultValue={editingItem.data.player?.address} className="form-control rounded-3" placeholder="Residential address" /></div>
                                        <div className="col-md-6"><label className="form-label small fw-bold">Caption/Heading (Optional)</label><input name="caption" defaultValue={editingItem.data.player?.caption} className="form-control rounded-3" placeholder="e.g. Club Veteran, Rising Star" /></div>
                                        <div className="col-md-12"><label className="form-label small fw-bold">Photo</label><input type="file" name="image" className="form-control rounded-3" /></div>
                                    </>
                                )}
                                {editingItem.type === 'match' && (
                                    <>
                                        <div className="col-md-6"><label className="form-label small fw-bold">Team One</label><input name="team_one" defaultValue={editingItem.data.team_one} className="form-control" /></div>
                                        <div className="col-md-6"><label className="form-label small fw-bold">Team Two</label><input name="team_two" defaultValue={editingItem.data.team_two} className="form-control" /></div>
                                        <div className="col-md-4"><label className="form-label small fw-bold">Date</label><input type="date" name="match_date" defaultValue={editingItem.data.match_date?.split(' ')[0]} className="form-control" /></div>
                                        <div className="col-md-4"><label className="form-label small fw-bold">Location</label><input name="location" defaultValue={editingItem.data.location} className="form-control" /></div>
                                        <div className="col-md-4"><label className="form-label small fw-bold">Status</label><select name="status" defaultValue={editingItem.data.status} className="form-select"><option>scheduled</option><option>live</option><option>completed</option></select></div>
                                        <div className="col-md-12"><label className="form-label small fw-bold">Result</label><input name="result" defaultValue={editingItem.data.result} className="form-control" /></div>
                                        <div className="col-md-12"><label className="form-label small fw-bold">Banner</label><input type="file" name="image" className="form-control" /></div>
                                    </>
                                )}
                                {editingItem.type === 'news' && (
                                    <>
                                        <div className="col-md-12"><label className="form-label small fw-bold">Title</label><input name="title" defaultValue={editingItem.data.title} className="form-control" /></div>
                                        <div className="col-md-12"><label className="form-label small fw-bold">Description</label><textarea name="description" defaultValue={editingItem.data.description} className="form-control" rows="4"></textarea></div>
                                        <div className="col-md-12"><label className="form-label small fw-bold">Image</label><input type="file" name="image" className="form-control" /></div>
                                    </>
                                )}
                                {editingItem.type === 'score' && (
                                    <>
                                        <div className="col-12 mb-2"><div className="alert alert-primary py-2 small fw-bold">{editingItem.match.team_one} vs {editingItem.match.team_two}</div></div>
                                        <div className="col-md-6"><label className="form-label small fw-bold">Player</label><select name="player_id" className="form-select" required><option value="">Select Player...</option>{allPlayers.map(p => (<option key={p.id} value={p.player?.id}>{p.name}</option>))}</select></div>
                                        <div className="col-md-3"><label className="form-label small fw-bold">Runs</label><input name="runs" type="number" defaultValue="0" className="form-control" /></div>
                                        <div className="col-md-3"><label className="form-label small fw-bold">Wickets</label><input name="wickets" type="number" defaultValue="0" className="form-control" /></div>
                                    </>
                                )}
                                <div className="col-12 mt-4 text-end border-top pt-4">
                                    <button type="button" onClick={() => setEditingItem(null)} className="btn btn-light px-4 me-2 rounded-pill">Cancel</button>
                                    <button type="submit" className="btn btn-primary px-5 fw-bold rounded-pill shadow-sm">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <>
                            {activeSection === 'overview' && (
                                <div className="row g-4">
                                    {[
                                        { label: 'Total Players', val: stats.total_players, icon: 'people', bg: 'primary' },
                                        { label: 'Pending Apps', val: stats.pending_approvals, icon: 'person-plus', bg: 'warning' },
                                        { label: 'Matches', val: stats.total_matches, icon: 'trophy', bg: 'info' },
                                        { label: 'News Posts', val: stats.total_news, icon: 'megaphone', bg: 'dark' }
                                    ].map(item => (
                                        <div className="col-md-3" key={item.label}>
                                            <div className={`card border-0 shadow-sm p-4 text-white bg-${item.bg} rounded-4`}>
                                                <div className="d-flex justify-content-between align-items-center mb-2">
                                                    <i className={`bi bi-${item.icon} fs-4 opacity-75`}></i>
                                                    <h6 className="text-uppercase mb-0 small opacity-75 fw-bold">{item.label}</h6>
                                                </div>
                                                <h2 className="mb-0 fw-bold">{item.val}</h2>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="col-12 mt-4">
                                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                                            <div className="card-header bg-white p-4 border-0 d-flex justify-content-between align-items-center">
                                                <h5 className="mb-0 fw-bold">Pending Registrations</h5>
                                                <span className="badge bg-danger-subtle text-danger px-3">{pendingPlayers.length} New Requests</span>
                                            </div>
                                            <div className="table-responsive">
                                                <table className="table table-hover mb-0 align-middle">
                                                    <thead className="bg-light"><tr><th className="px-4">Name</th><th>Email</th><th>Applied On</th><th>Action</th></tr></thead>
                                                    <tbody>
                                                        {pendingPlayers.map(p => (
                                                            <tr key={p.id}>
                                                                <td className="px-4 fw-bold">{p.name}</td><td>{p.email}</td>
                                                                <td className="small text-muted">{new Date(p.created_at).toLocaleDateString()}</td>
                                                                <td><button onClick={() => handleApprove(p.id)} className="btn btn-sm btn-success rounded-pill px-4 shadow-sm">Approve</button></td>
                                                            </tr>
                                                        ))}
                                                        {pendingPlayers.length === 0 && <tr><td colSpan="4" className="text-center py-5 text-muted fst-italic">No pending requests at the moment.</td></tr>}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeSection === 'players' && (
                                <>
                                    <div className="card border-0 shadow-sm mb-4 rounded-4">
                                        <div className="card-body p-4">
                                            <h5 className="fw-bold mb-4">Add Player Profile</h5>
                                            <form onSubmit={async (e) => {
                                                e.preventDefault();
                                                const fd = new FormData(e.target);
                                                try { await api.post('/admin/create-player', fd); toast.success('Player Created!'); e.target.reset(); fetchPlayers(); fetchStats(); }
                                                catch (err) { toast.error(err.response?.data?.message || err.message || 'Creation failed'); }
                                            }} className="row g-3">
                                                <div className="col-md-3"><input name="name" placeholder="Full Name" required className="form-control shadow-none" /></div>
                                                <div className="col-md-3"><input name="email" type="email" placeholder="Email Address" required className="form-control shadow-none" /></div>
                                                <div className="col-md-2"><input name="password" type="text" placeholder="Password" required className="form-control shadow-none" /></div>
                                                <div className="col-md-2">
                                                    <select name="role_type" className="form-select shadow-none">
                                                        <option value="Batsman">Batsman</option>
                                                        <option value="Bowler">Bowler</option>
                                                        <option value="All-rounder">All-rounder</option>
                                                        <option value="Wicketkeeper">Wicketkeeper</option>
                                                        <option value="Captain">Captain</option>
                                                    </select>
                                                </div>
                                                <div className="col-md-2"><input name="address" placeholder="Address" className="form-control shadow-none" /></div>
                                                <div className="col-md-2"><input name="caption" placeholder="Caption" className="form-control shadow-none" /></div>
                                                <div className="col-md-3 mt-3"><input type="file" name="image" className="form-control shadow-none" /></div>
                                                <div className="col-md-2 mt-3"><button type="submit" className="btn btn-primary w-100 fw-bold shadow-sm">Create Player</button></div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                                        <div className="table-responsive">
                                            <table className="table align-middle mb-0">
                                                <thead className="bg-light"><tr><th className="px-4">Player Details</th><th>Role / Style</th>{showPasswords && <th>Password</th>}<th>Status</th><th className="text-end px-4">Manage</th></tr></thead>
                                                <tbody>
                                                    {allPlayers.map(p => (
                                                        <tr key={p.id}>
                                                            <td className="px-4 d-flex align-items-center gap-3">
                                                                {p.player?.image ? <img src={`http://localhost:8000/storage/${p.player.image}`} style={{ width: '45px', height: '45px' }} className="rounded-circle object-fit-cover shadow-sm border border-2 border-white" /> : <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold shadow-sm" style={{ width: '45px', height: '45px' }}>{p.name.charAt(0)}</div>}
                                                                <div><div className="fw-bold">{p.name}</div><div className="small text-muted">{p.player?.address || 'No Address Set'}</div></div>
                                                            </td>
                                                            <td><div className="fw-bold small text-primary">{p.player?.role_type || 'Player'}</div><div className="small text-muted">{p.player?.batting_style}</div></td>
                                                            {showPasswords && <td><code className="bg-dark text-warning p-1 rounded small px-2">{p.player?.raw_password_view || 'N/A'}</code></td>}
                                                            <td><span className={`badge rounded-pill px-3 ${p.status === 'active' ? 'bg-success-subtle text-success border border-success' : 'bg-warning-subtle text-warning border border-warning'}`}>{p.status}</span></td>
                                                            <td className="text-end px-4">
                                                                <button onClick={() => setEditingItem({ type: 'player', data: p })} className="btn btn-sm btn-outline-primary me-2 rounded-circle shadow-none transition-all"><i className="bi bi-pencil-fill"></i></button>
                                                                <button onClick={() => handleDelete('player', p.id)} className="btn btn-sm btn-outline-danger rounded-circle shadow-none transition-all"><i className="bi bi-trash-fill"></i></button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeSection === 'matches' && (
                                <>
                                    <div className="card border-0 shadow-sm mb-4 rounded-4">
                                        <div className="card-body p-4">
                                            <h5 className="fw-bold mb-4">Schedule Match</h5>
                                            <form onSubmit={async (e) => {
                                                e.preventDefault();
                                                const fd = new FormData(e.target);
                                                try { await api.post('/admin/create-match', fd); toast.success('Scheduled!'); e.target.reset(); fetchMatches(); }
                                                catch (err) { toast.error(err.response?.data?.message || err.message || 'Failed'); }
                                            }} className="row g-3">
                                                <div className="col-md-3"><input name="team_one" placeholder="Team One" required className="form-control" /></div>
                                                <div className="col-md-3"><input name="team_two" placeholder="Team Two" required className="form-control" /></div>
                                                <div className="col-md-3"><input type="date" name="match_date" required className="form-control" /></div>
                                                <div className="col-md-3"><input name="location" placeholder="Location" required className="form-control" /></div>
                                                <div className="col-md-3"><input type="file" name="image" className="form-control" /></div>
                                                <div className="col-md-2"><button type="submit" className="btn btn-dark w-100">Schedule</button></div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                                        <div className="table-responsive">
                                            <table className="table align-middle mb-0">
                                                <thead className="bg-light"><tr><th className="px-4">Match Event</th><th>Location / Date</th><th>Status</th><th className="text-end px-4">Actions</th></tr></thead>
                                                <tbody>
                                                    {matches.map(m => (
                                                        <tr key={m.id}>
                                                            <td className="px-4 d-flex align-items-center gap-3 py-3">
                                                                {m.image && <img src={`http://localhost:8000/storage/${m.image}`} style={{ width: '60px', height: '40px' }} className="rounded shadow-sm" />}
                                                                <div className="fw-bold">{m.team_one} VS {m.team_two}</div>
                                                            </td>
                                                            <td><div className="fw-bold small">{m.location}</div><div className="small text-muted">{new Date(m.match_date).toLocaleDateString()}</div></td>
                                                            <td><span className={`badge rounded-pill text-uppercase shadow-sm ${m.status === 'scheduled' ? 'bg-primary' : m.status === 'live' ? 'bg-danger' : 'bg-success'}`} style={{ fontSize: '10px' }}>{m.status}</span></td>
                                                            <td className="text-end px-4">
                                                                <button onClick={() => setEditingItem({ type: 'score', data: { id: m.id }, match: m })} className="btn btn-sm btn-info text-white me-2 shadow-sm rounded-pill px-3" title="Update Player Scores"><i className="bi bi-star-fill me-1"></i> Score</button>
                                                                <button onClick={() => setEditingItem({ type: 'match', data: m })} className="btn btn-sm btn-outline-primary rounded-circle"><i className="bi bi-pencil"></i></button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeSection === 'news' && (
                                <>
                                    <div className="card border-0 shadow-sm mb-4 rounded-4">
                                        <div className="card-body p-4">
                                            <h5 className="fw-bold mb-4">Post Club News</h5>
                                            <form onSubmit={async (e) => {
                                                e.preventDefault();
                                                const fd = new FormData(e.target);
                                                try { await api.post('/admin/create-news', fd); toast.success('Published!'); e.target.reset(); fetchNews(); fetchStats(); }
                                                catch (err) { toast.error(err.response?.data?.message || err.message || 'Failed to publish'); }
                                            }} className="row g-3">
                                                <div className="col-12"><input name="title" placeholder="News Headline" required className="form-control h-lg" /></div>
                                                <div className="col-12"><textarea name="description" placeholder="Share details about the update..." required className="form-control" rows="3"></textarea></div>
                                                <div className="col-md-6"><input type="file" name="image" className="form-control" /></div>
                                                <div className="col-md-6 text-end align-self-end"><button type="submit" className="btn btn-primary px-5 fw-bold shadow-sm">Post News Article</button></div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                                        <div className="table-responsive">
                                            <table className="table align-middle">
                                                <thead className="bg-light"><tr><th className="px-4">Headline</th><th>Published On</th><th className="text-end px-4">Manage</th></tr></thead>
                                                <tbody>
                                                    {news.map(n => (
                                                        <tr key={n.id}>
                                                            <td className="px-4 py-3">
                                                                <div className="d-flex align-items-center gap-3">
                                                                    {n.image && <img src={`http://localhost:8000/storage/${n.image}`} style={{ width: '45px', height: '45px' }} className="rounded object-fit-cover shadow-sm" />}
                                                                    <div className="fw-bold">{n.title}</div>
                                                                </div>
                                                            </td>
                                                            <td className="small text-muted">{new Date(n.created_at).toLocaleString()}</td>
                                                            <td className="text-end px-4">
                                                                <button onClick={() => setEditingItem({ type: 'news', data: n })} className="btn btn-sm btn-outline-primary me-2 rounded-circle transition-all"><i className="bi bi-pencil"></i></button>
                                                                <button onClick={() => handleDelete('news', n.id)} className="btn btn-sm btn-outline-danger rounded-circle transition-all"><i className="bi bi-trash"></i></button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
