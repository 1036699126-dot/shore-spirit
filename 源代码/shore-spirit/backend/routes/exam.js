const express = require('express');
const router = express.Router();
const examController = require('../controllers/exam');

router.get('/stats', examController.getStats);
router.get('/modules', examController.getModuleStats);
router.post('/info', examController.updateExamInfo);

module.exports = router;
