const express = require('express');
const router = express.Router();
const practiceController = require('../controllers/practice');

router.post('/smart', practiceController.getSmartQuestions);
router.post('/module', practiceController.getModuleQuestions);
router.post('/real', practiceController.getRealQuestions);
router.post('/mistake', practiceController.getMistakeQuestions);
router.post('/submit', practiceController.submitPaper);
router.get('/report/:id', practiceController.getReport);

module.exports = router;
