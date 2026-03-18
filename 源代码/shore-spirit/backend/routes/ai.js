const express = require('express');
const router = express.Router();
const aiController = require('../controllers/ai');

router.post('/chat', aiController.chat);
router.post('/analyze', aiController.analyzeQuestion);
router.get('/diagnosis', aiController.getDiagnosis);

module.exports = router;
