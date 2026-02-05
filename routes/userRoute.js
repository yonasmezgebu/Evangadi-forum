const express = require('express');
const router = express.Router();

// importing auth middleware
const authMiddleware = require('../middleware/authMiddleware');

// importing controller functions (fixed path)
const { register, login, checkUser } = require('../controllers/userController');

// register route
router.post('/register', register);

// login route
router.post('/login', login);

// check user route
router.get('/check', authMiddleware, checkUser);

module.exports = router
