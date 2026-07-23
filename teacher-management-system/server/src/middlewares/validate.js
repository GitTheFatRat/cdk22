const validateTeacherInput = (req, res, next) => {
    const { name, email } = req.body;

    if (!name?.trim()) {
        return res.status(400).json({ success: false, message: 'Tên giáo viên là bắt buộc!' });
    }

    if (!email?.trim()) {
        return res.status(400).json({ success: false, message: 'Email giáo viên là bắt buộc!' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, message: 'Email không hợp lệ!' });
    }

    next();
};

const validatePositionInput = (req, res, next) => {
    const { name, code } = req.body;

    if (!name?.trim()) {
        return res.status(400).json({ success: false, message: 'Tên vị trí công tác là bắt buộc!' });
    }

    if (!code?.trim()) {
        return res.status(400).json({ success: false, message: 'Mã vị trí công tác là bắt buộc!' });
    }

    next();
};

module.exports = {
    validateTeacherInput,
    validatePositionInput,
};