const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// MongoDB Connection
const DB_URL = "mongodb://127.0.0.1:27017/shreyDB_1";

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    branch: String
});

// Student Model
const Student = mongoose.model("ShreyTB", studentSchema);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Experiment 9 - Student REST API!");
});

// 1. POST - Add a new student
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);

        const result = await student.save();

        res.status(201).json({
            message: "Student added successfully!",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding student",
            error: error.message
        });
    }
});

// 2. GET - Retrieve all students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students fetched successfully!",
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });
    }
});

// 3. PUT - Update student by ID
app.put("/students/:id", async (req, res) => {
    try {
        const studentId = req.params.id;

        const result = await Student.findByIdAndUpdate(
            studentId,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!result) {
            return res.status(404).json({
                message: "Student not found!"
            });
        }

        res.status(200).json({
            message: "Student updated successfully!",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating student",
            error: error.message
        });
    }
});

// 4. DELETE - Delete student by ID
app.delete("/students/:id", async (req, res) => {
    try {
        const studentId = req.params.id;

        const result = await Student.findByIdAndDelete(studentId);

        if (!result) {
            return res.status(404).json({
                message: "Student not found!"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully!",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting student",
            error: error.message
        });
    }
});

// Connect MongoDB and Start Server
mongoose.connect(DB_URL)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });