require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const { analyzeTransactions } = require('./utils/apriori');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/high_utility_project';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((error) => console.error('MongoDB error:', error.message));

app.get('/', (req, res) => {
  res.json({ message: 'Backend running' });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, userid, emailid, phoneno, address } = req.body;

    if (!username || !password || !userid || !emailid || !phoneno || !address) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const existing = await User.findOne({
      $or: [{ username }, { userid }, { emailid }]
    });

    if (existing) {
      return res.status(400).json({ message: 'Username, User ID, or Email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      password: hashedPassword,
      userid,
      emailid,
      phoneno,
      address
    });

    return res.status(201).json({
      message: 'Registered successfully.',
      user: {
        username: user.username,
        userid: user.userid,
        emailid: user.emailid,
        phoneno: user.phoneno,
        address: user.address
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Registration failed.', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    return res.json({
      message: 'Login successful.',
      user: {
        username: user.username,
        userid: user.userid,
        emailid: user.emailid,
        phoneno: user.phoneno,
        address: user.address
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed.', error: error.message });
  }
});

app.post('/api/analyze', async (req, res) => {
  try {
    const { transactions, minSupport = 0.2, topN = 10 } = req.body;

    if (!Array.isArray(transactions) || !transactions.length) {
      return res.status(400).json({ message: 'Transactions are required.' });
    }

    const result = analyzeTransactions(transactions, Number(minSupport), Number(topN));
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Analysis failed.', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
