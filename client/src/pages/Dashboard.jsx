
import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Dashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const response = await API.get("/applications");
                const data = response.data;

                setApplications(
                    Array.isArray(data)
                        ? data
                        : data.applications || []
                );
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load applications"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    const total = applications.length;
    const applied = applications.filter(a => a.status === "Applied").length;
    const interviews = applications.filter(a => a.status === "Interview").length;
    const selected = applications.filter(a => a.status === "Selected").length;
    const rejected = applications.filter(a => a.status === "Rejected").length;

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="dashboard-content">
                    <p>Loading your dashboard...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="dashboard-content">
                <section className="welcome-section">
                    <div>
                        <p className="dashboard-label">OVERVIEW</p>
                        <h1>Your Job Search Dashboard</h1>
                        <p>Track your applications and stay organized throughout your job search.</p>
                    </div>

                    <Link to="/applications" className="primary-button">
                        + Add Application
                    </Link>
                </section>

                {error && <p className="error">{error}</p>}

                <section className="stats-grid">
                    <div className="stat-card total-card">
                        <p>Total Applications</p>
                        <h2>{total}</h2>
                        <span>All your applications</span>
                    </div>

                    <div className="stat-card applied-card">
                        <p>Applied</p>
                        <h2>{applied}</h2>
                        <span>Applications submitted</span>
                    </div>

                    <div className="stat-card interview-card">
                        <p>Interviews</p>
                        <h2>{interviews}</h2>
                        <span>Interview opportunities</span>
                    </div>

                    <div className="stat-card selected-card">
                        <p>Selected</p>
                        <h2>{selected}</h2>
                        <span>Successful applications</span>
                    </div>

                    <div className="stat-card rejected-card">
                        <p>Rejected</p>
                        <h2>{rejected}</h2>
                        <span>Unsuccessful applications</span>
                    </div>
                </section>

                <section className="recent-section">
                    <div className="section-heading">
                        <div>
                            <h2>Recent Applications</h2>
                            <p>Your latest job application activity</p>
                        </div>

                        <Link to="/applications">View All →</Link>
                    </div>

                    {applications.length === 0 ? (
                        <div className="empty-state">
                            <h3>No applications yet</h3>
                            <p>Start tracking your job search by adding your first application.</p>
                            <Link to="/applications" className="primary-button">
                                Add Your First Application
                            </Link>
                        </div>
                    ) : (
                        <div className="application-list">
                            {[...applications]
                                .sort((a, b) =>
                                    new Date(b.createdAt || b.appliedDate || 0) -
                                    new Date(a.createdAt || a.appliedDate || 0)
                                )
                                .slice(0, 5)
                                .map(application => (
                                    <div className="application-item" key={application._id}>
                                        <div className="company-info">
                                            <div className="company-icon">
                                                {application.company?.charAt(0).toUpperCase()}
                                            </div>

                                            <div>
                                                <h3>{application.company}</h3>
                                                <p>{application.role}</p>
                                            </div>
                                        </div>

                                        <span className={`status ${application.status.toLowerCase()}`}>
                                            {application.status}
                                        </span>
                                    </div>
                                ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
};

export default Dashboard;
