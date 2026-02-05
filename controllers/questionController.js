const db = require('../db/dbConfig');
const { StatusCodes } = require('http-status-codes');

async function postQuestion(req, res) {
  const { title, description } = req.body;
  const { userId } = req.user || {};

  if (!title || !description) {
    return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Title and description are required' });
  }
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'User not authenticated' });
  }

  try {
    await db.query(
      'INSERT INTO questions (userid, title, description) VALUES (?, ?, ?)',
      [userId, title, description]
    );
    res.status(StatusCodes.CREATED).json({ message: 'Question posted successfully' });
  } catch (error) {
    console.error("DB error:", error.message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Error posting question' });
  }
}

async function getAllQuestions(req, res) {
  try {
    const [questions] = await db.query(
      `SELECT q.questionid, q.title, q.description, u.username 
       FROM questions q 
       JOIN users u ON q.userid = u.userid 
       ORDER BY q.questionid DESC`
    );
    res.status(StatusCodes.OK).json(questions);
  } catch (error) {
    console.error("DB error:", error.message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching questions' });
  }
}

async function getQuestionById(req, res) {
  const { id } = req.params;

  try {
    const [rows] = await db.query(
      `SELECT q.questionid, q.title, q.description, u.username 
       FROM questions q 
       JOIN users u ON q.userid = u.userid 
       WHERE q.questionid = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({ message: 'Question not found' });
    }

    res.status(StatusCodes.OK).json(rows[0]);
  } catch (error) {
    console.error("DB error:", error.message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching question' });
  }
}

module.exports = { postQuestion, getAllQuestions, getQuestionById };
