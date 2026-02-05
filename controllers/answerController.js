const db = require('../db/dbConfig');
const { StatusCodes } = require('http-status-codes');

async function postAnswer(req, res) {
  const { answer, questionid } = req.body;
  const { userId } = req.user || {};

  // Validate input
  if (!answer || !questionid) {
    return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Answer and question ID are required' });
  }
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'User not authenticated' });
  }

  try {
    await db.query(
      'INSERT INTO answers (questionid, userid, answer) VALUES (?, ?, ?)',
      [questionid, userId, answer]
    );

    return res.status(StatusCodes.CREATED).json({ message: 'Answer posted successfully' });
  } catch (error) {
    console.error("DB error:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Error posting answer' });
  }
}

async function getAnswersByQuestion(req, res) {
  const { id } = req.params;

  try {
    const [answers] = await db.query(
      `SELECT a.answerid, a.answer, a.questionid, u.username 
       FROM answers a 
       JOIN users u ON a.userid = u.userid 
       WHERE a.questionid = ? 
       ORDER BY a.answerid ASC`,
      [id]
    );

    // If no answers found, return empty array (frontend can handle this)
    return res.status(StatusCodes.OK).json(answers);
  } catch (error) {
    console.error("DB error:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching answers' });
  }
}

module.exports = { postAnswer, getAnswersByQuestion };
