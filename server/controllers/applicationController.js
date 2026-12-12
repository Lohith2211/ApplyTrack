
const mongoose = require("mongoose");
const Application = require("../models/Application");

// Add a new job application
const createApplication = async (req, res) => {
    try {
        const {
            company,
            role,
            location,
            package: salaryPackage,
            status,
            appliedDate,
            interviewDate,
            notes
        } = req.body;

        if (
            !company?.trim() ||
            !role?.trim()
        ) {
            return res.status(400).json({
                message: "Company and role are required"
            });
        }

        const validStatuses = [
            "Applied",
            "Interview",
            "Selected",
            "Rejected"
        ];

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        if (
            salaryPackage !== undefined &&
            (!Number.isFinite(Number(salaryPackage)) ||
             Number(salaryPackage) < 0)
        ) {
            return res.status(400).json({
                message: "Package must be a non-negative number"
            });
        }

        const application = await Application.create({
            user: req.user._id,
            company,
            role,
            location,
            package: salaryPackage,
            status,
            appliedDate,
            interviewDate: interviewDate || null,
            notes
        });

        res.status(201).json({
            message: "Application added successfully",
            application
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to add application"
        });
    }
};

// Get all applications belonging to logged-in user
const getApplications = async (req, res) => {
    try {
        const { status, search } = req.query;

        const filter = {
            user: req.user._id
        };

        if (status) {
            filter.status = status;
        }

        if (search) {
            const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { company: { $regex: safeSearch, $options: "i" } },
                { role: { $regex: safeSearch, $options: "i" } }
            ];
        }

        const applications = await Application.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to fetch applications"
        });
    }
};

// Update an application
const updateApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const allowedFields = [
            "company",
            "role",
            "location",
            "package",
            "status",
            "appliedDate",
            "interviewDate",
            "notes"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (
            updates.company !== undefined &&
            !updates.company.trim()
        ) {
            return res.status(400).json({
                message: "Company cannot be empty"
            });
        }

        if (
            updates.role !== undefined &&
            !updates.role.trim()
        ) {
            return res.status(400).json({
                message: "Role cannot be empty"
            });
        }

        if (
            updates.status !== undefined &&
            !["Applied", "Interview", "Selected", "Rejected"]
                .includes(updates.status)
        ) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        if (
            updates.package !== undefined &&
            (!Number.isFinite(Number(updates.package)) ||
             Number(updates.package) < 0)
        ) {
            return res.status(400).json({
                message: "Invalid package amount"
            });
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: id,
                user: req.user._id
            },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application updated successfully",
            application
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to update application"
        });
    }
};

// Delete an application
const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndDelete({
            _id: id,
            user: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to delete application"
        });
    }
};

module.exports = {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication
};
