
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

function CreateResume() {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");

    const [title, setTitle] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [linkedIn, setLinkedIn] = useState("");
    const [github, setGithub] = useState("");
    const [portfolio, setPortfolio] = useState("");

    const [summary, setSummary] = useState("");

    const [education, setEducation] = useState([
        {
            degree: "",
            college: "",
            year: "",
            percentage: ""
        }
    ]);

    const [skills, setSkills] = useState("");

    const [experience, setExperience] = useState([
        {
            company: "",
            position: "",
            duration: "",
            description: ""
        }
    ]);

    const [projects, setProjects] = useState([
        {
            projectName: "",
            technologies: "",
            description: ""
        }
    ]);

    const [certifications, setCertifications] = useState("");

    // EDUCATION FUNCTIONS

    const addEducation = () => {
        setEducation([
            ...education,
            {
                degree: "",
                college: "",
                year: "",
                percentage: ""
            }
        ]);
    };

    const handleEducationChange = (index, e) => {
        const updated = [...education];

        updated[index][e.target.name] = e.target.value;

        setEducation(updated);
    };

    const removeEducation = (index) => {
        setEducation(education.filter((_, i) => i !== index));
    };

    // EXPERIENCE FUNCTIONS

    const addExperience = () => {
        setExperience([
            ...experience,
            {
                company: "",
                position: "",
                duration: "",
                description: ""
            }
        ]);
    };

    const handleExperienceChange = (index, e) => {
        const updated = [...experience];

        updated[index][e.target.name] = e.target.value;

        setExperience(updated);
    };

    const removeExperience = (index) => {
        setExperience(experience.filter((_, i) => i !== index));
    };

    // PROJECT FUNCTIONS

    const addProject = () => {
        setProjects([
            ...projects,
            {
                projectName: "",
                technologies: "",
                description: ""
            }
        ]);
    };

    const handleProjectChange = (index, e) => {
        const updated = [...projects];

        updated[index][e.target.name] = e.target.value;

        setProjects(updated);
    };

    const removeProject = (index) => {
        setProjects(projects.filter((_, i) => i !== index));
    };

    // SUBMIT FORM

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        const resumeData = {
            title,

            personalInfo: {
                fullName,
                email,
                phone,
                address,
                linkedIn,
                github,
                portfolio
            },

            summary,

            education,

            skills: skills.split(",").map(skill => skill.trim()).filter(Boolean),

            experience,

            projects,

            certifications: certifications
                .split(",")
                .map(item => item.trim())
                .filter(Boolean)
        };

        try {

            if (id) {

                await axios.put(
                    `http://localhost:5000/api/resumes/${id}`,
                    resumeData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                toast.success("Resume updated successfully");

            } else {

                await axios.post(
                    "http://localhost:5000/api/resumes",
                    resumeData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                toast.success("Resume created successfully");
            }

            setTimeout(() => {
                navigate("/dashboard");
            }, 1200);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

        }
    };

    return (

        <div className="resume-form-container">

            <h1>Create Your Resume</h1>

            <form onSubmit={handleSubmit}>

                {/* PERSONAL INFORMATION */}

                <h2>Personal Information</h2>

                <input
                    type="text"
                    placeholder="Resume Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="LinkedIn URL"
                    value={linkedIn}
                    onChange={(e) => setLinkedIn(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="GitHub URL"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Portfolio URL"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                />

                {/* SUMMARY */}

                <h2>Professional Summary</h2>

                <textarea
                    placeholder="Write your professional summary"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    rows="4"
                />

                {/* EDUCATION */}

                <h2>Education</h2>

                {education.map((edu, index) => (

                    <div className="form-section" key={index}>

                        <input
                            name="degree"
                            placeholder="Degree"
                            value={edu.degree}
                            onChange={(e) => handleEducationChange(index, e)}
                        />

                        <input
                            name="college"
                            placeholder="College"
                            value={edu.college}
                            onChange={(e) => handleEducationChange(index, e)}
                        />

                        <input
                            name="year"
                            placeholder="Year"
                            value={edu.year}
                            onChange={(e) => handleEducationChange(index, e)}
                        />

                        <input
                            name="percentage"
                            placeholder="Percentage / CGPA"
                            value={edu.percentage}
                            onChange={(e) => handleEducationChange(index, e)}
                        />

                        {education.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeEducation(index)}
                            >
                                Remove Education
                            </button>
                        )}

                    </div>

                ))}

                <button type="button" onClick={addEducation}>
                    + Add Education
                </button>

                {/* SKILLS */}

                <h2>Skills</h2>

                <input
                    type="text"
                    placeholder="Java, React, Node.js, MongoDB"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                />

                <p>Separate skills using commas.</p>

                {/* EXPERIENCE */}

                <h2>Work Experience</h2>

                {experience.map((exp, index) => (

                    <div className="form-section" key={index}>

                        <input
                            name="company"
                            placeholder="Company Name"
                            value={exp.company}
                            onChange={(e) => handleExperienceChange(index, e)}
                        />

                        <input
                            name="position"
                            placeholder="Job Position"
                            value={exp.position}
                            onChange={(e) => handleExperienceChange(index, e)}
                        />

                        <input
                            name="duration"
                            placeholder="Duration"
                            value={exp.duration}
                            onChange={(e) => handleExperienceChange(index, e)}
                        />

                        <textarea
                            name="description"
                            placeholder="Work Description"
                            value={exp.description}
                            onChange={(e) => handleExperienceChange(index, e)}
                        />

                        {experience.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeExperience(index)}
                            >
                                Remove Experience
                            </button>
                        )}

                    </div>

                ))}

                <button type="button" onClick={addExperience}>
                    + Add Experience
                </button>

                {/* PROJECTS */}

                <h2>Projects</h2>

                {projects.map((project, index) => (

                    <div className="form-section" key={index}>

                        <input
                            name="projectName"
                            placeholder="Project Name"
                            value={project.projectName}
                            onChange={(e) => handleProjectChange(index, e)}
                        />

                        <input
                            name="technologies"
                            placeholder="Technologies Used"
                            value={project.technologies}
                            onChange={(e) => handleProjectChange(index, e)}
                        />

                        <textarea
                            name="description"
                            placeholder="Project Description"
                            value={project.description}
                            onChange={(e) => handleProjectChange(index, e)}
                        />

                        {projects.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeProject(index)}
                            >
                                Remove Project
                            </button>
                        )}

                    </div>

                ))}

                <button type="button" onClick={addProject}>
                    + Add Project
                </button>

                {/* CERTIFICATIONS */}

                <h2>Certifications</h2>

                <input
                    type="text"
                    placeholder="Java Certification, React Certification"
                    value={certifications}
                    onChange={(e) => setCertifications(e.target.value)}
                />

                <p>Separate certifications using commas.</p>

                <button type="submit" className="submit-resume">
                    {id ? "Update Resume" : "Save Resume"}
                </button>

            </form>

        </div>
    );
}

export default CreateResume;
