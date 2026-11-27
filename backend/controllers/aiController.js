const axios = require("axios");
const Resume = require("../models/Resume");

const buildFullResumeWithAI = async (req, res) => {
    try {
        const {
            title,
            personalInfo = {},
            summary = "",
            education = [],
            skills = [],
            experience = [],
            projects = [],
            certifications = []
        } = req.body;

        if (!personalInfo.fullName || !personalInfo.email) {
            return res.status(400).json({
                message: "Full name and email are required"
            });
        }

        if (!process.env.GROQ_API_KEY) {
            return res.status(500).json({
                message: "GROQ_API_KEY is missing in server .env"
            });
        }

        const systemInstruction = `
You are an expert ATS resume writer. Enhance and polish the candidate's provided resume fields into a complete, professional, ATS-optimized resume.
Return ONLY valid JSON matching this exact structure:
{
  "title": "string",
  "summary": "string (2-3 crisp ATS-friendly sentences)",
  "education": [
    {
      "degree": "string",
      "college": "string",
      "year": "string",
      "percentage": "string"
    }
  ],
  "skills": ["string"],
  "experience": [
    {
      "company": "string",
      "position": "string",
      "duration": "string",
      "description": "string"
    }
  ],
  "projects": [
    {
      "projectName": "string",
      "technologies": "string",
      "description": "string"
    }
  ],
  "certifications": ["string"]
}

Rules:
- Keep all real facts provided by the user (college, degree, year, percentage, company, position, duration, projectName, certifications) intact—do NOT invent fake companies, degrees, or dates.
- Write a compelling 2-3 sentence "summary" based on their target title, skills, and projects.
- Rewrite rough "experience" and "projects" descriptions into crisp, action-oriented, impact-driven statements.
- If an experience or project item is completely blank, omit it from the returned array.
- Clean up and organize "skills" (and add closely implied core skills from their projects if helpful).
`;

        const userPrompt = `
Candidate Resume Input Data:
${JSON.stringify(
    {
        title,
        fullName: personalInfo.fullName,
        summary,
        education,
        skills,
        experience,
        projects,
        certifications
    },
    null,
    2
)}
`;

        const groqResponse = await axios.post(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
                messages: [
                    { role: "system", content: systemInstruction },
                    { role: "user", content: userPrompt }
                ],
                response_format: { type: "json_object" },
                temperature: 0.4
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const rawContent =
            groqResponse.data?.choices?.[0]?.message?.content || "{}";

        const cleanedJson = rawContent
            .replace(/^```json\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/```$/i, "")
            .trim();

        const generated = JSON.parse(cleanedJson);

        const newResume = await Resume.create({
            userId: req.user.id || req.user._id,
            title: generated.title || title || `${personalInfo.fullName} - Resume`,
            personalInfo: {
                fullName: personalInfo.fullName,
                email: personalInfo.email,
                phone: personalInfo.phone || "",
                address: personalInfo.address || "",
                linkedIn: personalInfo.linkedIn || "",
                github: personalInfo.github || "",
                portfolio: personalInfo.portfolio || ""
            },
            summary: generated.summary || summary,
            education: Array.isArray(generated.education) ? generated.education : education,
            skills: Array.isArray(generated.skills) ? generated.skills : skills,
            experience: Array.isArray(generated.experience) ? generated.experience : experience,
            projects: Array.isArray(generated.projects) ? generated.projects : projects,
            certifications: Array.isArray(generated.certifications)
                ? generated.certifications
                : certifications
        });

        res.status(201).json({
            message: "Resume built and saved by Groq AI!",
            resume: newResume
        });
    } catch (error) {
        console.error(
            "Groq AI Build Error:",
            error.response?.data || error.message
        );
        res.status(500).json({
            message:
                error.response?.data?.error?.message ||
                error.message ||
                "Failed to build resume with Groq AI"
        });
    }
};

module.exports = {
    buildFullResumeWithAI
};