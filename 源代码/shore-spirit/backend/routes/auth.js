const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth');

router.post('/login', authController.login);
router.get('/user', authController.getUserInfo);
router.post('/update', authController.updateUserInfo);

module.exports = router;
