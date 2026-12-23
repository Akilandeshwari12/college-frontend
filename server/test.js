const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require("./routes/authRoutes");

const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const courseRoutes = require("./routes/courseRoutes");
const departmentRoutes = require("./routes/departmentRoutes");

// JWT Middleware
const authMiddleware = require("./controller/authMiddleware");

// Public Auth Routes
app.use("/api/auth", authRoutes);

// Protected CRUD Routes
app.use("/students", authMiddleware, studentRoutes);
app.use("/teachers", authMiddleware, teacherRoutes);
app.use("/courses", authMiddleware, courseRoutes);
app.use("/departments", authMiddleware, departmentRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("College Management System API Running!");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
