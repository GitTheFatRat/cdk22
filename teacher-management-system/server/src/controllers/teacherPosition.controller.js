const TeacherPosition = require('../models/TeacherPosition.model');

const getAll = async (req, res) => {
    try {
        const teacherPositions = await TeacherPosition.find();
        res.status(200).json(teacherPositions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const position = await TeacherPosition.findById(req.params.id);
        if (!position) {
            return res.status(404).json({ message: 'Không tìm thấy vị trí công tác' });
        }
        res.status(200).json(position);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const create = async (req, res) => {
    try {
        const { name, code, des, isActive } = req.body;
        const newPosition = new TeacherPosition({ name, code, des, isActive });
        await newPosition.save();
        res.status(201).json(newPosition);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const { name, code, des, isActive } = req.body;
        const updated = await TeacherPosition.findByIdAndUpdate(
            req.params.id,
            { name, code, des, isActive },
            { new: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Không tìm thấy vị trí công tác' });
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const deleted = await TeacherPosition.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Không tìm thấy vị trí công tác' });
        }
        res.status(200).json({ message: 'Xoá vị trí công tác thành công' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAll, getById, create, update, remove };