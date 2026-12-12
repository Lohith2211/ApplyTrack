
import React, { useEffect, useState } from "react";

const getDateValue = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().split("T")[0];
};

const ApplicationForm = ({ initialData, onSave, onCancel, loading }) => {
    const [formData, setFormData] = useState({
        company: "",
        role: "",
        location: "",
        package: "",
        status: "Applied",
        appliedDate: new Date().toISOString().split("T")[0],
        interviewDate: "",
        notes: ""
    });

    const [error, setError] = useState("");

    useEffect(() => {
        if (initialData) {
            setFormData({
                company: initialData.company || "",
                role: initialData.role || "",
                location: initialData.location || "",
                package: initialData.package ?? "",
                status: initialData.status || "Applied",
                appliedDate: getDateValue(initialData.appliedDate),
                interviewDate: getDateValue(initialData.interviewDate),
                notes: initialData.notes || ""
            });
        } else {
            setFormData({
                company: "",
                role: "",
                location: "",
                package: "",
                status: "Applied",
                appliedDate: new Date().toISOString().split("T")[0],
                interviewDate: "",
                notes: ""
            });
        }
        setError("");
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.company.trim() || !formData.role.trim()) {
            setError("Company name and job role are required.");
            return;
        }

        if (formData.package !== "" &&
            (!Number.isFinite(Number(formData.package)) ||
             Number(formData.package) < 0)) {
            setError("Package must be a valid non-negative number.");
            return;
        }

        try {
            await onSave({
                ...formData,
                company: formData.company.trim(),
                role: formData.role.trim(),
                package: formData.package === "" ? 0 : Number(formData.package),
                appliedDate: formData.appliedDate || null,
                interviewDate: formData.interviewDate || null
            });
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to save application."
            );
        }
    };

    return (
        <form className="application-form" onSubmit={handleSubmit}>
            <h2>{initialData ? "Edit Application" : "Add New Application"}</h2>

            {error && <p className="error">{error}</p>}

            <div className="form-grid">
                <label>
                    Company Name *
                    <input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Google"
                        required
                    />
                </label>

                <label>
                    Job Role *
                    <input
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        placeholder="e.g. Software Engineer"
                        required
                    />
                </label>

                <label>
                    Location
                    <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Hyderabad"
                    />
                </label>

                <label>
                    Package (LPA)
                    <input
                        type="number"
                        name="package"
                        min="0"
                        step="0.1"
                        value={formData.package}
                        onChange={handleChange}
                        placeholder="e.g. 8"
                    />
                </label>

                <label>
                    Application Status
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </label>

                <label>
                    Applied Date
                    <input
                        type="date"
                        name="appliedDate"
                        value={formData.appliedDate}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Interview Date
                    <input
                        type="date"
                        name="interviewDate"
                        value={formData.interviewDate}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <label>
                Notes
                <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Add interview details or other notes"
                    rows="3"
                />
            </label>

            <div className="form-actions">
                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : initialData ? "Update Application" : "Add Application"}
                </button>

                {onCancel && (
                    <button type="button" onClick={onCancel} disabled={loading}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default ApplicationForm;
