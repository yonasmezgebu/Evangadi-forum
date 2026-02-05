const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const answerRoutes = require('./routes/answerRoute');
const userRoutes = require('./routes/userRoute');
const questionRoutes = require('./routes/questionRoute');

const app = express();
const port = process.env.PORT || 5500;
const cors = require('cors');
app.use(cors());

const dbconnection = require('./db/dbConfig');

app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/answers', answerRoutes);

async function start() {
  try {
    // Use query if execute is not supported
    await dbconnection.query("SELECT 1");
    app.listen(port, () => {
      console.log("DB connection established");
      console.log(`Listening on port ${port}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

start();



