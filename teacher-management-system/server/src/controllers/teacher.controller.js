const Teacher = require('../models/Teacher.model');
const User = require('../models/User.model');
const { GenerateUniqueTeacherCode } = require('../utils/generateTeacherCode');
const { getPagination } = require('../utils/pagination');

exports.getTeachers = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';

        let query = {};
        if (search) {
            query = {
                code: { $regex: search, $options: 'i' },
            };
        }

        const totalItems = await Teacher.countDocuments(query);

        const teachers = await Teacher.find(query)
            .populate('userId', 'name email phoneNumber address avatar role isActive')
            .populate('teacherPositionsId', 'name code des')
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });

        const pagination = getPagination(page, limit, totalItems);

        res.status(200).json({
            success: true,
            data: teachers,
            pagination,
        });
    } catch (error) {
        next(error);
    }
};

exports.createTeacher = async (req, res, next) => {
    try {
        const {
            name,
            email,
            phoneNumber,
            address,
            startDate,
            teacherPositionsId,
            degrees,
        } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Tên và Email không được để trống!',
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email này đã tồn tại trong hệ thống!',
            });
        }

        const newUser = await User.create({
            name,
            email,
            phoneNumber: phoneNumber || '',
            address: address || '',
            role: 'TEACHER',
        });

        const code = await GenerateUniqueTeacherCode();

        const newTeacher = await Teacher.create({
            userId: newUser._id,
            code,
            startDate: startDate || new Date(),
            teacherPositionsId: teacherPositionsId || [],
            degrees: degrees || [],
            isActive: true,
        });

        const populatedTeacher = await Teacher.findById(newTeacher._id)
            .populate('userId', 'name email phoneNumber address avatar role')
            .populate('teacherPositionsId', 'name code des');

        res.status(201).json({
            success: true,
            message: 'Tạo thông tin giáo viên thành công!',
            data: populatedTeacher,
        });
    } catch (error) {
        next(error);
    }
};