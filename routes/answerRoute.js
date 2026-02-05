const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { postAnswer, getAnswersByQuestion } = require('../controllers/answerController'); //  corrected path

// Post a new answer
router.post('/', auth, postAnswer);

// Get all answers for a question
router.get('/:id', getAnswersByQuestion); //  param name matches controller

module.exports = router;
 