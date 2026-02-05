const dbconnection = require('../db/dbConfig');
const bcrypt = require('bcrypt');
const { StatusCodes } = require('http-status-codes');
const jwt = require('jsonwebtoken');

async function register(req, res) {
  const { username, lastname, email, password } = req.body;

  if (!username || !lastname || !email || !password) {
    return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Please provide all fields' });
  }

  try {
    const [existingUser] = await dbconnection.query(
      'SELECT username, userid FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUser.length > 0) {
      return res.status(StatusCodes.CONFLICT).json({ message: 'User already exists' });
    }

    if (password.length < 8) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Password must be at least 8 characters long' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await dbconnection.query(
      'INSERT INTO users (username, lastname, email, password) VALUES (?, ?, ?, ?)',
      [username, lastname, email, hashedPassword]
    );

    res.status(StatusCodes.CREATED).json({ message: 'User registered successfully' });
  } catch (error) {
    console.log(error.message);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Something went wrong, try again later!' });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Please provide all fields' });
  }

  try {
    const [user] = await dbconnection.query(
      'SELECT userid, username, email, password FROM users WHERE email = ?',
      [email]
    );

    if (user.length === 0) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user[0].password);
    if (!isMatch) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Invalid credentials' });
    }

    const { userid, username } = user[0];

    const token = jwt.sign(
      { username, userId: userid },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(StatusCodes.OK).json({ message: 'User logged in successfully', token });
  } catch (error) {
    console.log(error.message);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Something went wrong, try again later!' });
  }
}

async function checkUser(req, res) {
  try {
    const { userId } = req.user; // set by authMiddleware
    const [rows] = await dbconnection.query('SELECT userid, username, email FROM users WHERE userid = ?', [userId]);
    if (rows.length === 0) {
      return res.status(401).json({ message: 'User not found' });
    }
    res.json({ user: rows[0] }); // ✅ return user object
  } catch (error) {
    res.status(500).json({ message: 'Error checking user' });
  }
}


module.exports = {
  register,
  login,
  checkUser
};

