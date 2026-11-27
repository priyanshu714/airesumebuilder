
import React, { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Dashboard() {
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    // GET ALL RESUMES
    const getResumes = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const res = await API.get("/api/resumes", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setResumes(res.data);

        } catch (error) {
            console.error("Fetch resumes error:", error);
            toast.error("Failed to fetch resumes");

            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getResumes();
    }, []);

    // DELETE RESUME
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resume?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await API.delete(`/api/resumes/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            toast.success("Resume deleted successfully");
            getResumes();

        } catch (error) {
            console.error("Delete resume error:", error);
            toast.error(
                error.response?.data?.message ||
                "Failed to delete resume"
            );
        }
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        toast.success("Logged out successfully");
        navigate("/login");
    };

    return (
        <div className="dashboard-container">

            {/* NAVBAR */}
            <nav className="dashboard-navbar">
                <h2>AI Resume Builder</h2>

                <div className="navbar-right">
                    <img
                        src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(user?.name || "User")}`}
                        alt="Profile"
                        className="profile-img"
                    />

                    <span id="xyz">
                        Welcome, {user?.name}
                    </span>

                    <button
                        id="abc"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* MAIN CONTENT */}
            <div className="dashboard-content">

                <div className="dashboard-header">
                    <div>
                        <h1>My Resumes</h1>
                        <p>
                            Generate and manage your AI-built professional resumes
                        </p>
                    </div>

                    <button onClick={() => navigate("/ai-build")}>
                        Build Resume with AI✦
                    </button>
                </div>

                {/* RESUME LIST */}
                {loading ? (
                    <h3>Loading resumes...</h3>

                ) : resumes.length === 0 ? (
                    <div className="empty-state">
                        <h2>No Resumes Found</h2>
                        <p>
                            Create your first ATS-ready resume with AI!
                        </p>

                        <button onClick={() => navigate("/ai-build")}>
                            Build Resume with AI
                        </button>
                    </div>

                ) : (
                    <div className="resume-grid">

                        {resumes.map((resume) => (
                            <div
                                className="resume-card"
                                key={resume._id}
                            >
                                <h3>{resume.title}</h3>

                                <p>
                                    {resume.personalInfo?.fullName || "No Name"}
                                </p>

                                <p>
                                    {resume.personalInfo?.email || "No Email"}
                                </p>

                                <small>
                                    Last Updated:{" "}
                                    {new Date(
                                        resume.updatedAt
                                    ).toLocaleDateString()}
                                </small>

                                <div className="resume-actions">

                                    <button
                                        onClick={() =>
                                            navigate(`/preview/${resume._id}`)
                                        }
                                    >
                                        Preview
                                    </button>

                                    <button
                                        onClick={() =>
                                            navigate(`/ai-build?id=${resume._id}`)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(resume._id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default Dashboard;
