const express = require("express");
const studentRoutes = require("./routes/student.routes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student CRUD API is running",
    });
});

app.use("/api/students", studentRoutes);

module.exports = app;