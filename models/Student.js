const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    course: String,
    year_level: Number,
    section: String,
    gender: String
}, { 
    timestamps: true 
});

module.exports = mongoose.model('Student', studentSchema);