const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
    name: String,
    email: String,
    subject: String,
    salary: Number
});

module.exports = mongoose.model("Teacher", teacherSchema);