
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import ApplicationForm from "../components/ApplicationForm";
import Navbar from "../components/Navbar";

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [editing, setEditing] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const fetchApplications = async () => {
        try {
            setError("");
            const response = await API.get("/applications", {
                params: { search, status }
            });
            const data = response.data;
            setApplications(
    Array.isArray(data)
        ? data
        : data.applications || []
);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load applications. Please log in again."
            );
        } finally {
            setPageLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, [search, status]);

    const handleSave = async (formData) => {
        setLoading(true);
        setNotice("");

        try {
            if (editing) {
                await API.put(`/applications/${editing._id}`, formData);
                setNotice("Application updated successfully!");
            } else {
                await API.post("/applications", formData);
                setNotice("Application added successfully!");
            }

            setEditing(null);
            setShowForm(false);
            await fetchApplications();
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (application) => {
        setEditing(application);
        setShowForm(true);
        setNotice("");
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) return;

        try {
            setError("");
            setNotice("");
            await API.delete(`/applications/${id}`);
            setNotice("Application deleted successfully!");
            await fetchApplications();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to delete application."
            );
        }
    };

    const handleAddNew = () => {
        setEditing(null);
        setShowForm(true);
        setNotice("");
    };

    const handleCancel = () => {
        setEditing(null);
        setShowForm(false);
    };

    if (pageLoading) {
        return <div className="page-container">Loading applications...</div>;
    }

    return (
        <div className="page-container">
            <Navbar />
            <div className="page-header">
                <div>
                    <h1>My Applications</h1>
                    <p>Track and manage all your job applications.</p>
                </div>

                <div className="form-actions">
                    <Link to="/dashboard" className="secondary-button">
                        Dashboard
                    </Link>

                    <button onClick={handleAddNew}>
                        + Add Application
                    </button>
                </div>
            </div>

            {notice && <p className="success-message">{notice}</p>}
            {error && <p className="error">{error}</p>}

            {showForm && (
                <ApplicationForm
                    key={editing?._id || "new"}
                    initialData={editing}
                    onSave={handleSave}
                    onCancel={handleCancel}
                    loading={loading}
                />
            )}

            <div className="filter-section">
                <input
                    type="text"
                    placeholder="Search company or job role..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>

            <div className="application-list">
                {applications.length === 0 ? (
                    <p>No applications found. Add your first application!</p>
                ) : (
                    applications.map((application) => (
                        <div className="application-item" key={application._id}>
                            <div className="application-details">
                                <h3>{application.company}</h3>
                                <p>{application.role}</p>
                                <p>Location: {application.location || "Not specified"}</p>
                                <p>
                                    Package: {application.package
                                        ? `${application.package} LPA`
                                        : "Not specified"}
                                </p>
                                <p>
                                    Applied: {application.appliedDate
                                        ? new Date(application.appliedDate).toLocaleDateString()
                                        : "Not specified"}
                                </p>
                                {application.interviewDate && (
                                    <p>
                                        Interview: {new Date(
                                            application.interviewDate
                                        ).toLocaleDateString()}
                                    </p>
                                )}
                                {application.notes && <p>Notes: {application.notes}</p>}
                            </div>

                            <div className="application-actions">
                                <span className={`status ${application.status?.toLowerCase()}`}>
                                    {application.status}
                                </span>

                                <button onClick={() => handleEdit(application)}>
                                    Edit
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(application._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Applications;
