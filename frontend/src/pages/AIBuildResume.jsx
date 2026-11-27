
import React, { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

function AIBuildResume() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");

    const storedUser = JSON.parse(localStorage.getItem("user"));

    const [loading, setLoading] = useState(false);

    // PERSONAL INFORMATION
    const [title, setTitle] = useState("");
    const [fullName, setFullName] = useState(storedUser?.name || "");
    const [email, setEmail] = useState(storedUser?.email || "");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [linkedIn, setLinkedIn] = useState("");
    const [github, setGithub] = useState("");
    const [portfolio, setPortfolio] = useState("");

    // SUMMARY
    const [summary, setSummary] = useState("");

    // EDUCATION
    const [education, setEducation] = useState([
        {
            degree: "",
            college: "",
            year: "",
            percentage: ""
        }
    ]);

    // SKILLS
    const [skills, setSkills] = useState("");

    // EXPERIENCE
    const [experience, setExperience] = useState([
        {
            company: "",
            position: "",
            duration: "",
            description: ""
        }
    ]);

    // PROJECTS
    const [projects, setProjects] = useState([
        {
            projectName: "",
            technologies: "",
            description: ""
        }
    ]);

    // CERTIFICATIONS
    const [certifications, setCertifications] = useState("");

    // LOAD EXISTING RESUME WHEN EDITING
    useEffect(() => {
        if (!id) return;

        const fetchResume = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await API.get(
                    `/api/resumes/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = res.data;

                setTitle(data.title || "");
                setFullName(data.personalInfo?.fullName || "");
                setEmail(data.personalInfo?.email || "");
                setPhone(data.personalInfo?.phone || "");
                setAddress(data.personalInfo?.address || "");
                setLinkedIn(data.personalInfo?.linkedIn || "");
                setGithub(data.personalInfo?.github || "");
                setPortfolio(data.personalInfo?.portfolio || "");
                setSummary(data.summary || "");

                if (data.education?.length > 0) {
                    setEducation(
                        data.education.map((edu) => ({
                            degree: edu.degree || "",
                            college: edu.college || "",
                            year: edu.year || "",
                            percentage: edu.percentage || ""
                        }))
                    );
                }

                setSkills(
                    Array.isArray(data.skills)
                        ? data.skills.join(", ")
                        : ""
                );

                if (data.experience?.length > 0) {
                    setExperience(
                        data.experience.map((exp) => ({
                            company: exp.company || "",
                            position: exp.position || "",
                            duration: exp.duration || "",
                            description: exp.description || ""
                        }))
                    );
                }

                if (data.projects?.length > 0) {
                    setProjects(
                        data.projects.map((proj) => ({
                            projectName: proj.projectName || "",
                            technologies: proj.technologies || "",
                            description: proj.description || ""
                        }))
                    );
                }

                setCertifications(
                    Array.isArray(data.certifications)
                        ? data.certifications.join(", ")
                        : ""
                );

            } catch (error) {
                console.error("Fetch resume error:", error);
                toast.error("Failed to load resume");
            }
        };

        fetchResume();
    }, [id]);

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
        setEducation(
            education.filter((_, i) => i !== index)
        );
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
        setExperience(
            experience.filter((_, i) => i !== index)
        );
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
        setProjects(
            projects.filter((_, i) => i !== index)
        );
    };

    // BUILD WITH AI OR UPDATE EXISTING RESUME
    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        const payload = {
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

            skills: skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean),

            experience,
            projects,

            certifications: certifications
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
        };

        try {
            setLoading(true);

            if (id) {
                await API.put(
                    `/api/resumes/${id}`,
                    payload,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                toast.success("Resume updated successfully!");

                navigate(`/preview/${id}`);

            } else {
                const res = await API.post(
                    "/api/resumes/ai-build",
                    payload,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                toast.success(
                    res.data.message || "Resume built by AI!"
                );

                const createdId = res.data.resume?._id;

                navigate(
                    createdId
                        ? `/preview/${createdId}`
                        : "/dashboard"
                );
            }

        } catch (error) {
            console.error("Resume submission error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to process resume"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="resume-form-container">

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1.5rem",
                    flexWrap: "wrap",
                    gap: "0.75rem"
                }}
            >
                <h1 style={{ marginBottom: 0 }}>
                    {id
                        ? "Edit AI Resume"
                        : "Build Your Resume with AI"}
                </h1>

                <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    style={{
                        backgroundColor: "#1c222d",
                        border: "1px solid #272e3b"
                    }}
                >
                    Back to Dashboard
                </button>
            </div>

            <form onSubmit={handleSubmit}>

                {/* PERSONAL INFORMATION */}

                <h2>Personal Information</h2>

                <input
                    type="text"
                    placeholder="Resume Title / Target Role (e.g., Full-Stack Developer)"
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

                <h2>Professional Summary / Career Goal Notes</h2>

                <textarea
                    placeholder="Write rough notes or leave blank — AI will craft a strong ATS-friendly summary"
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
                            onChange={(e) =>
                                handleEducationChange(index, e)
                            }
                        />

                        <input
                            name="college"
                            placeholder="College"
                            value={edu.college}
                            onChange={(e) =>
                                handleEducationChange(index, e)
                            }
                        />

                        <input
                            name="year"
                            placeholder="Year"
                            value={edu.year}
                            onChange={(e) =>
                                handleEducationChange(index, e)
                            }
                        />

                        <input
                            name="percentage"
                            placeholder="Percentage / CGPA"
                            value={edu.percentage}
                            onChange={(e) =>
                                handleEducationChange(index, e)
                            }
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

                <button
                    type="button"
                    onClick={addEducation}
                >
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

                <p>
                    Separate skills using commas (AI will organize
                    and add closely related skills).
                </p>

                {/* EXPERIENCE */}

                <h2>Work Experience</h2>

                {experience.map((exp, index) => (
                    <div className="form-section" key={index}>

                        <input
                            name="company"
                            placeholder="Company Name"
                            value={exp.company}
                            onChange={(e) =>
                                handleExperienceChange(index, e)
                            }
                        />

                        <input
                            name="position"
                            placeholder="Job Position"
                            value={exp.position}
                            onChange={(e) =>
                                handleExperienceChange(index, e)
                            }
                        />

                        <input
                            name="duration"
                            placeholder="Duration"
                            value={exp.duration}
                            onChange={(e) =>
                                handleExperienceChange(index, e)
                            }
                        />

                        <textarea
                            name="description"
                            placeholder="Rough work notes (AI will rewrite into impactful bullet points)"
                            value={exp.description}
                            onChange={(e) =>
                                handleExperienceChange(index, e)
                            }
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

                <button
                    type="button"
                    onClick={addExperience}
                >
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
                            onChange={(e) =>
                                handleProjectChange(index, e)
                            }
                        />

                        <input
                            name="technologies"
                            placeholder="Technologies Used"
                            value={project.technologies}
                            onChange={(e) =>
                                handleProjectChange(index, e)
                            }
                        />

                        <textarea
                            name="description"
                            placeholder="Rough project idea/features (AI will write a strong project description)"
                            value={project.description}
                            onChange={(e) =>
                                handleProjectChange(index, e)
                            }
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

                <button
                    type="button"
                    onClick={addProject}
                >
                    + Add Project
                </button>

                {/* CERTIFICATIONS */}

                <h2>Certifications</h2>

                <input
                    type="text"
                    placeholder="Java Certification, React Certification"
                    value={certifications}
                    onChange={(e) =>
                        setCertifications(e.target.value)
                    }
                />

                <p>
                    Separate certifications using commas.
                </p>

                {/* SUBMIT */}

                <button
                    type="submit"
                    className="submit-resume"
                    disabled={loading}
                >
                    {loading
                        ? "AI is building your resume..."
                        : id
                            ? "Update Resume"
                            : "Build Resume with AI"}
                </button>

            </form>
        </div>
    );
}

export default AIBuildResume;
