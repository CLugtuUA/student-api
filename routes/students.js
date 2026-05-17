const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// 1. CREATE
router.post('/', async function(req, res, next) {
    try {
        const newStudent = new Student(req.body);
        const savedStudent = await newStudent.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        next(error); 
    }
});

// 2. READ ALL WITH FILTERING
router.get('/', async function(req, res, next) {
    try {
        const filter = {};
        if (req.query.course) filter.course = req.query.course;
        if (req.query.year_level) filter.year_level = req.query.year_level;
        if (req.query.gender) filter.gender = req.query.gender;

        const students = await Student.find(filter);
        res.status(200).json(students);
    } catch (error) {
        next(error);
    }
});

// 3. READ ONE
router.get('/:id', async function(req, res, next) {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
});

// 4. UPDATE 
router.put('/:id', async function(req, res, next) {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        
        if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
        
        res.status(200).json({
            message: "Student updated successfully",
            data: updatedStudent
        });
    } catch (error) {
        next(error);
    }
});

// 5. DELETE
router.delete('/:id', async function(req, res, next) {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) return res.status(404).json({ message: "Student not found" });
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        next(error);
    }
});

module.exports = router;