
const Resume = require("../models/Resume");

// CREATE RESUME
const createResume = async (req, res) => {
    try {
        const resume = await Resume.create({
            ...req.body,
            userId: req.user.id
        });

        res.status(201).json({
            message: "Resume created successfully",
            resume
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL RESUMES
const getResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({
            userId: req.user.id
        });

        res.status(200).json(resumes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET SINGLE RESUME
const getResumeById = async (req, res) => {
    try {
        const resume = await Resume.findOne({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!resume) {
            return res.status(404).json({
                message: "Resume not found"
            });
        }

        res.status(200).json(resume);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// UPDATE RESUME
const updateResume = async (req, res) => {
    try {
        const resume = await Resume.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!resume) {
            return res.status(404).json({
                message: "Resume not found"
            });
        }

        res.status(200).json({
            message: "Resume updated successfully",
            resume
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// DELETE RESUME
const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!resume) {
            return res.status(404).json({
                message: "Resume not found"
            });
        }

        res.status(200).json({
            message: "Resume deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    createResume,
    getResumes,
    getResumeById,
    updateResume,
    deleteResume
};
