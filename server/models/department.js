
const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
    departmentName: String,
    hod: String,
    totalStudents: Number
});

module.exports = mongoose.model("Department", departmentSchema);
