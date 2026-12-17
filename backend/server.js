const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authroutes");
const careerRoutes = require("./routes/careerRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const learningRoutes = require("./routes/learningRoutes");
const profileRoutes = require("./routes/profileRoutes");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "SkillSpring API is running!" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/careers", careerRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/learning", learningRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/resources", resourceRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`SkillSpring backend running on port ${PORT}`);
  });
};

startServer();