const express = require('express');
const router = express.Router();

const teacherPositionController = require('../controllers/teacherPosition.controller');

router.get('/', teacherPositionController.getAll);

router.get('/:id', teacherPositionController.getById);

router.post('/', teacherPositionController.create);

router.put('/:id', teacherPositionController.update);

router.delete('/:id', teacherPositionController.remove);

module.exports = router;
