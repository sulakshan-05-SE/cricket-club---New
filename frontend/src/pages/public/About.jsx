const About = () => {
    return (
        <div className="pb-5">
            {/* Header */}
            <div className="bg-dark text-white py-5 text-center mb-5">
                <div className="container py-lg-5">
                    <h1 className="display-3 fw-bold mb-3">About Our Club</h1>
                    <p className="lead text-secondary max-width-lg mx-auto">Founded in 1998, we have grown from a local group of enthusiasts to the region's premier cricket destination.</p>
                </div>
            </div>

            {/* Mission/Vision */}
            <div className="container" style={{ marginTop: '-4rem' }}>
                <div className="row g-4 justify-content-center">
                    {[
                        { icon: "bi-shield-check", title: "Our Legacy", desc: "Over 25 years of cricket excellence and community building." },
                        { icon: "bi-graph-up-arrow", title: "Our Vision", desc: "To become the premier training hub for future international stars." },
                        { icon: "bi-people-fill", title: "Community", desc: "A family beyond the field. We support each other in all endeavors." },
                        { icon: "bi-heart-pulse-fill", title: "Passion", desc: "Cricketing isn't just a sport for us; it's a way of life." }
                    ].map((item, i) => (
                        <div key={i} className="col-sm-6 col-md-3">
                            <div className="card h-100 p-4 text-center border-0 shadow-lg">
                                <div className="bg-primary bg-opacity-10 rounded-4 p-3 d-inline-block mx-auto mb-3">
                                    <i className={`bi ${item.icon} fs-2 text-primary`}></i>
                                </div>
                                <h5 className="fw-bold mb-2">{item.title}</h5>
                                <p className="text-muted small mb-0">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Story */}
            <div className="container my-5 pt-5">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-6">
                        <h2 className="display-5 fw-bold mb-4">A Journey of Grit and Glory</h2>
                        <div className="text-secondary lh-lg">
                            <p>Our club started on a dusty patch of ground with just three bats and a leather ball. Through the dedication of our founding members, we slowly transformed into the powerhouse we are today.</p>
                            <p>We believe that cricket is more than just runs and wickets. It teaches discipline, teamwork, and resilience—values that every player carries with them for life.</p>
                            <p>Today, with state-of-the-art facilities and world-class coaching staff, we continue to push the boundaries of what a local club can achieve.</p>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="rounded-5 overflow-hidden shadow-lg transform-rotate-1">
                            <img src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Club Story" className="img-fluid" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
