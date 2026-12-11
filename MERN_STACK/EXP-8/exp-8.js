const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// MongoDB Connection
const DB_URL = "mongodb://127.0.0.1:27017/studentDB";

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    branch: String
});

// Student Model
const Student = mongoose.model("Student", studentSchema);

// Home API
app.get("/", (req, res) => {
    res.send("Welcome to Experiment 8 - MongoDB CRUD Operations!");
});


// 1. INSERT 5 STUDENT RECORDS
app.post("/insert-students", async (req, res) => {
    try {
        const students = [
            {
                name: "Rahul",
                age: 21,
                course: "B.Tech",
                branch: "CSE"
            },
            {
                name: "Aman",
                age: 19,
                course: "B.Tech",
                branch: "IT"
            },
            {
                name: "Priya",
                age: 22,
                course: "B.Tech",
                branch: "CSE"
            },
            {
                name: "Sneha",
                age: 20,
                course: "B.Tech",
                branch: "ECE"
            },
            {
                name: "Rohit",
                age: 23,
                course: "B.Tech",
                branch: "CSE"
            }
        ];

        const result = await Student.insertMany(students);

        res.status(201).json({
            message: "5 student records inserted successfully!",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: "Error inserting students",
            error: error.message
        });
    }
});


// 2. FIND ALL STUDENTS OLDER THAN 20
app.get("/students/older-than-20", async (req, res) => {
    try {
        const students = await Student.find({
            age: { $gt: 20 }
        });

        res.status(200).json({
            message: "Students older than 20 fetched successfully!",
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });
    }
});


// 3. UPDATE STUDENT AGE USING $SET
app.put("/update-student/:name", async (req, res) => {
    try {
        const { age } = req.body;
        const studentName = req.params.name;

        const result = await Student.updateOne(
            { name: studentName },
            { $set: { age: age } }
        );

        res.status(200).json({
            message: "Student age updated successfully!",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating student",
            error: error.message
        });
    }
});


// 4. DELETE ONE STUDENT
app.delete("/delete-student/:name", async (req, res) => {
    try {
        const studentName = req.params.name;

        const result = await Student.deleteOne({
            name: studentName
        });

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