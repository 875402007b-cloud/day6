
import express from "express";
import mongoose from "mongoose";
import Student from "../model/Student.js";

const router = express.Router();

// Validate MongoDB ID
function validateStudentID(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid Student ID"
        });
    }
    next();
}

// POST - Create Student
router.post("/", async (req, res) => {
    console.log("POST Student API reached");
    console.log("Received data:", req.body);

    try {
        const { name, email, department, age, rollNumber } = req.body;

        if (!name || !email || !department || age === undefined || !rollNumber) {
            return res.status(400).json({
                message: "Please provide all student details"
            });
        }

        const student = await Student.create({
            name,
            email,
            department,
            age: Number(age),
            rollNumber
        });

        console.log("Student saved successfully");

        return res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {
        console.error("POST ERROR:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or Roll Number already exists"
            });
        }

        return res.status(500).json({
            message: "Student creation failed",
            error: error.message
        });
    }
});

// GET - Get All Students
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();

        return res.status(200).json({
            message: "Students fetched successfully",
            students
        });

    } catch (error) {
        console.error("GET ERROR:", error);

        return res.status(500).json({
            message: "Failed to fetch students",
            error: error.message
        });
    }
});

// GET - Get Student By ID
router.get("/:id", validateStudentID, async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json(student);

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch student",
            error: error.message
        });
    }
});

// PUT - Update Student
router.put("/:id", validateStudentID, async (req, res) => {
    try {
        const { name, email, department, age, rollNumber } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;
        if (department !== undefined) updates.department = department;
        if (age !== undefined) updates.age = Number(age);
        if (rollNumber !== undefined) updates.rollNumber = rollNumber;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No fields provided for update"
            });
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        console.error("PUT ERROR:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or Roll Number already exists"
            });
        }

        return res.status(500).json({
            message: "Student update failed",
            error: error.message
        });
    }
});

// DELETE - Delete Student
router.delete("/:id", validateStudentID, async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error("DELETE ERROR:", error);

        return res.status(500).json({
            message: "Student deletion failed",
            error: error.message
        });
    }
});

export default router;
