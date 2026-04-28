import { useState, useEffect } from 'react';
import api from '../../api/axios';

const News = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await api.get('/news');
                setNews(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    if (loading) return <div className="container text-center py-5"><div className="spinner-border text-primary"></div></div>;

    return (
        <div className="container py-5">
            <header className="mb-5 text-center">
                <h1 className="display-4 fw-bold">Club News</h1>
                <p className="lead text-muted">Updates, achievements, and notices for our members and fans.</p>
            </header>

            <div className="row g-4">
                {news.length > 0 ? news.map((item) => (
                    <div key={item.id} className="col-md-6 col-lg-4">
                        <div className="card h-100 border-0 shadow-sm overflow-hidden">
                            <div className="bg-light" style={{ height: '200px' }}>
                                {item.image ? (
                                    <img src={`http://localhost:8000/storage/${item.image}`} alt={item.title} className="w-100 h-100 object-fit-cover" />
                                ) : (
                                    <div className="w-100 h-100 d-flex align-items-center justify-content-center">
                                        <i className="bi bi-newspaper fs-1 text-muted opacity-25"></i>
                                    </div>
                                )}
                            </div>
                            <div className="card-body p-4">
                                <span className="small text-primary fw-bold text-uppercase">Exclusive</span>
                                <h3 className="h5 fw-bold mt-2 mb-3">{item.title}</h3>
                                <p className="text-secondary small line-clamp-3 mb-4">{item.description}</p>
                                <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                                    <span className="text-muted small">{new Date(item.created_at).toLocaleDateString()}</span>
                                    <button className="btn btn-link text-primary btn-sm p-0 fw-bold text-decoration-none">READ MORE</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-12 text-center py-5 text-muted italic">No fresh news today. Check back later!</div>
                )}
            </div>
        </div>
    );
};

export default News;
