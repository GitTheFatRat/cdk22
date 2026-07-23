const mongoose = require('mongoose');

const teacherPositionSchema = new mongoose.Schema(
    {
        code: { type: String },
        des: { type: String },
        name: { type: String },
        isActive: { type: Boolean, default: true },
        isDeleted: { type: Boolean, default: false },
    },
    { timestamps: true }
);

module.exports = mongoose.model('TeacherPosition', teacherPositionSchema);
