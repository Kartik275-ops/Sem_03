const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const Student = require("./models/Student");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/Student_DB";
const fields = ["rollNo", "name", "age", "gender", "branch", "year", "email", "city", "cgpa"];

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static("public"));

function studentData(body) {
    const data = {};
    for (const field of fields) {
        if (body[field] !== undefined) data[field] = body[field];
    }
    for (const field of ["rollNo", "age", "year", "cgpa"]) {
        if (data[field] !== undefined && data[field] !== "") data[field] = Number(data[field]);
    }
    return data;
}

function isApi(req) {
    return req.path === "/api" || req.path.startsWith("/api/") || req.is("application/json");
}

function handleError(res, error, req) {
    console.error(error);
    if (isApi(req)) return res.status(error.status || 500).json({ message: error.message });
    return res.status(error.status || 500).render("error", { message: error.message || "Something went wrong." });
}

app.get("/", (req, res) => res.redirect("/students"));

// EJS student management pages
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find().sort({ rollNo: 1 }).lean();
        res.render("students/index", { students, message: req.query.message });
    } catch (error) { handleError(res, error, req); }
});

app.get("/students/new", (req, res) => res.render("students/new", { student: {}, error: null }));

app.post("/students", async (req, res) => {
    try {
        await Student.create(studentData(req.body));
        res.redirect("/students?message=Student%20created");
    } catch (error) { res.status(400).render("students/new", { student: req.body, error: error.message }); }
});

app.get("/students/:rollNo/edit", async (req, res) => {
    try {
        const student = await Student.findOne({ rollNo: Number(req.params.rollNo) }).lean();
        if (!student) return res.status(404).render("error", { message: "Student not found." });
        res.render("students/edit", { student, error: null });
    } catch (error) { handleError(res, error, req); }
});

app.put("/students/:rollNo", async (req, res) => {
    try {
        const student = await Student.findOneAndUpdate(
            { rollNo: Number(req.params.rollNo) }, studentData(req.body),
            { new: true, runValidators: true }
        );
        if (!student) return res.status(404).render("error", { message: "Student not found." });
        res.redirect("/students?message=Student%20updated");
    } catch (error) {
        res.status(400).render("students/edit", { student: { ...req.body, rollNo: Number(req.params.rollNo) }, error: error.message });
    }
});

app.delete("/students/:rollNo", async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({ rollNo: Number(req.params.rollNo) });
        if (!student) return res.status(404).render("error", { message: "Student not found." });
        res.redirect("/students?message=Student%20deleted");
    } catch (error) { handleError(res, error, req); }
});

// REST API uses the same Student collection as the EJS interface.
app.get("/api/students", async (req, res) => {
    try { res.json(await Student.find().sort({ rollNo: 1 })); }
    catch (error) { handleError(res, error, req); }
});

app.get("/api/students/:rollNo", async (req, res) => {
    try {
        const student = await Student.findOne({ rollNo: Number(req.params.rollNo) });
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json(student);
    } catch (error) { handleError(res, error, req); }
});

app.post("/api/students", async (req, res) => {
    try { res.status(201).json(await Student.create(studentData(req.body))); }
    catch (error) { handleError(res, error, req); }
});

app.put("/api/students/:rollNo", async (req, res) => {
    try {
        const student = await Student.findOneAndUpdate(
            { rollNo: Number(req.params.rollNo) }, studentData(req.body),
            { new: true, runValidators: true }
        );
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json(student);
    } catch (error) { handleError(res, error, req); }
});

app.delete("/api/students/:rollNo", async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({ rollNo: Number(req.params.rollNo) });
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Student deleted" });
    } catch (error) { handleError(res, error, req); }
});

app.use((req, res) => {
    if (isApi(req)) return res.status(404).json({ message: "Route not found" });
    res.status(404).render("error", { message: "Page not found." });
});

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB connected: Student_DB");
        app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
    })
    .catch((error) => console.error("MongoDB connection error:", error.message));
