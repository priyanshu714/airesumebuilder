
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

const connectDB = require("./config/db");
const router = require("./routes/studentRoute");

app.use(express.json());
app.use(cors());

app.use("/api/v1", router);

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`App is running on ${PORT}`);
});
