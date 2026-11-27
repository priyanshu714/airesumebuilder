
import React, { useState, useEffect } from "react";
import API from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function PreviewResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const res = await API.get(`/api/resumes/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setResume(res.data);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load resume"
        );

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id, navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="preview-container">
        <h3>Loading resume preview...</h3>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="preview-container">
        <h2>Resume not found</h2>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const {
    title,
    personalInfo = {},
    summary,
    education = [],
    skills = [],
    experience = [],
    projects = [],
    certifications = [],
  } = resume;

  const visibleEducation = education.filter(
    (edu) => edu.degree || edu.college || edu.year || edu.percentage
  );

  const visibleExperience = experience.filter(
    (exp) => exp.company || exp.position || exp.duration || exp.description
  );

  const visibleProjects = projects.filter(
    (proj) => proj.projectName || proj.technologies || proj.description
  );

  return (
    <div className="preview-page">
      {/* ACTION BAR (hidden during print via CSS .no-print) */}
      <div className="preview-actions no-print">
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>

        <button onClick={() => navigate(`/ai-build?id=${resume._id}`)}>
          Edit Resume
        </button>

        <button onClick={handlePrint}>Print / Save as PDF</button>
      </div>

      {/* RESUME SHEET */}
      <div className="resume-sheet">
        <header className="resume-header">
          <h1>{personalInfo.fullName || title || "Untitled Resume"}</h1>

          {title && personalInfo.fullName && (
            <p className="resume-subtitle">{title}</p>
          )}

          <div className="contact-info">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
          </div>

          <div className="social-links">
            {personalInfo.linkedIn && (
              <a href={personalInfo.linkedIn} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}

            {personalInfo.github && (
              <a href={personalInfo.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}

            {personalInfo.portfolio && (
              <a href={personalInfo.portfolio} target="_blank" rel="noreferrer">
                Portfolio
              </a>
            )}
          </div>
        </header>

        {summary && (
          <section className="resume-section">
            <h2>Professional Summary</h2>
            <p>{summary}</p>
          </section>
        )}

        {visibleExperience.length > 0 && (
          <section className="resume-section">
            <h2>Work Experience</h2>

            {visibleExperience.map((exp, index) => (
              <div className="resume-item" key={exp._id || index}>
                <div className="item-header">
                  <h3>{exp.position || "Role"}</h3>
                  {exp.duration && <span>{exp.duration}</span>}
                </div>

                {exp.company && <p className="item-sub">{exp.company}</p>}
                {exp.description && <p>{exp.description}</p>}
              </div>
            ))}
          </section>
        )}

        {visibleProjects.length > 0 && (
          <section className="resume-section">
            <h2>Projects</h2>

            {visibleProjects.map((proj, index) => (
              <div className="resume-item" key={proj._id || index}>
                <div className="item-header">
                  <h3>{proj.projectName || "Project"}</h3>
                  {proj.technologies && <span>{proj.technologies}</span>}
                </div>

                {proj.description && <p>{proj.description}</p>}
              </div>
            ))}
          </section>
        )}

        {visibleEducation.length > 0 && (
          <section className="resume-section">
            <h2>Education</h2>

            {visibleEducation.map((edu, index) => (
              <div className="resume-item" key={edu._id || index}>
                <div className="item-header">
                  <h3>{edu.degree || "Degree"}</h3>
                  {edu.year && <span>{edu.year}</span>}
                </div>

                <p className="item-sub">
                  {[edu.college, edu.percentage].filter(Boolean).join(" • ")}
                </p>
              </div>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section className="resume-section">
            <h2>Skills</h2>

            <div className="skills-list">
              {skills.map((skill, index) => (
                <span className="skill-badge" key={index}>
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="resume-section">
            <h2>Certifications</h2>

            <ul className="certifications-list">
              {certifications.map((cert, index) => (
                <li key={index}>{cert}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

export default PreviewResume;
