
const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        default: "My Resume"
    },

    personalInfo: {
        fullName: String,
        email: String,
        phone: String,
        address: String,
        linkedIn: String,
        github: String,
        portfolio: String
    },

    summary: {
        type: String
    },

    education: [
        {
            degree: String,
            college: String,
            year: String,
            percentage: String
        }
    ],

    skills: [String],

    experience: [
        {
            company: String,
            position: String,
            duration: String,
            description: String
        }
    ],

    projects: [
        {
            projectName: String,
            technologies: String,
            description: String
        }
    ],

    certifications: [String]

}, { timestamps: true });

module.exports = mongoose.model("Resume", resumeSchema);
