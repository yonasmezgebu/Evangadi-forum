const { StatusCodes } = require('http-status-codes');
const jwt = require('jsonwebtoken');

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  //  Strictly check for Bearer prefix
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //  Match the payload from jwt.sign ({ userId: userid })
    req.user = { userId: decoded.userId };

    next();
  } catch (error) {
    console.error('JWT verification failed:', error.message);
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Invalid token' });
  }
}

module.exports = authMiddleware;


