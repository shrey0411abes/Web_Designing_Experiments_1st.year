// ============================================
// EXPERIMENT 7
// Connect Express.js with MongoDB
// Create studentDB database and students collection
// ============================================


const express = require("express");
const mongoose = require("mongoose");

// Step 1: Create Express application
const app = express();
const PORT = 3000;

// Step 2: Middleware to read JSON data
app.use(express.json());

// Step 3: Connect to MongoDB
const DB_URL = "mongodb://127.0.0.1:27017/studentDB";

// Step 4: Define Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    branch: String
});

// Step 5: Create Student Model
const Student = mongoose.model("Student", studentSchema);

// Step 6: Home API
app.get("/", (req, res) => {
    res.send("Welcome to Experiment 7 - MongoDB Connection!");
});

// Step 7: Create Database and Collection API
app.get("/create-database", async (req, res) => {
    try {
        const db = mongoose.connection.db;

        // Check whether students collection exists
        const collections = await db.listCollections({
            name: "students"
        }).toArray();

        // Create collection if it does not exist
        if (collections.length === 0) {
            await db.createCollection("students");
        }

        res.status(200).send(
            "studentDB database and students collection created successfully!"
        );

    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Step 8: Get All Students API
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students fetched successfully",
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Database error",
            error: error.message
        });
    }
});

// Step 9: Connect Database and Start Server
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
