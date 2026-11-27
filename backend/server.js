
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const resuneRoutes=require("./routes/resumeRoutes")

dotenv.config();

const app = express();

const connectDB = require("./config/db");


app.use(express.json());
app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://localhost:3000",
            process.env.FRONTEND_URL
        ].filter(Boolean),
        credentials: true
    })
);

app.use("/api/auth", authRoutes);
app.use("/api/resumes", resuneRoutes);

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`App is running on ${PORT}`);
});
