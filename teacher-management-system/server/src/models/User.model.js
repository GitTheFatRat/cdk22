const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        email: { type: String },
        address: { type: String },
        dob: { type: Date },
        name: { type: String },
        phoneNumber: { type: String },
        role: { type: String },
        isDeleted: { type: Boolean, default: false },
        accountId: { type: mongoose.Schema.Types.ObjectId },
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
