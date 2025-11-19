const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');
const { signupValidator } = require('../utils/validators');

router.post('/signup', signupValidator, signup);
router.post('/login', login);

module.exports = router;
