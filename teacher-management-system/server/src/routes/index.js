const express = require('express');
const router = express.Router();

const teacherPositionRoute = require('./teacherPosition.route');
const teacherRoute = require('./teacher.route');

router.use('/teacher-positions', teacherPositionRoute);
router.use('/teachers', teacherRoute);

module.exports = router;
