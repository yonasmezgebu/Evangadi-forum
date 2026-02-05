const express = require('express');
const router = express.Router();
const { postQuestion, getAllQuestions, getQuestionById } = require('../controllers/questionController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, postQuestion);
router.get('/', getAllQuestions);
router.get('/:id', getQuestionById); //  new route

module.exports = router;
