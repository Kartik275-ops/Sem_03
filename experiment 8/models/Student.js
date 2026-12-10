const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    rollNo: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, min: 0 },
    gender: String,
    branch: String,
    year: { type: Number, min: 1 },
    email: { type: String, trim: true },
    city: { type: String, trim: true },
    cgpa: { type: Number, min: 0, max: 10 }
});

// Explicit collection name: students
module.exports = mongoose.model("Student", studentSchema, "Students");

