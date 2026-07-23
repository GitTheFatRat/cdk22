const mongoose = require('mongoose');

const degreeSchema = new mongoose.Schema({
    type: { type: String },
    school: { type: String },
    major: { type: String },
    year: { type: Number },
    isGraduated: { type: Boolean },
});

const teacherSchema = new mongoose.Schema(
    {
        code: { type: String },
        startDate: { type: Date },
        isActive: { type: Boolean, default: true },
        isDeleted: { type: Boolean, default: false },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        teacherPositionsId: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TeacherPosition' }],
        degrees: [degreeSchema],
    },
    { timestamps: true }
);

module.exports = mongoose.model('Teacher', teacherSchema);
