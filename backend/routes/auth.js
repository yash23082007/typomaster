import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { requireAuth } from './middleware.js';

const router = Router();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegisterInput({ name = '', email = '', password = '' }) {
  const errors = [];
  if (!name.trim() || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  if (!emailRegex.test(email.trim().toLowerCase())) {
    errors.push('A valid email is required');
  }
  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }
  return errors;
}

function validateLoginInput({ email = '', password = '' }) {
  const errors = [];
  if (!emailRegex.test(email.trim().toLowerCase())) {
    errors.push('A valid email is required');
  }
  if (!password) {
    errors.push('Password is required');
  }
  return errors;
}

function createToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

router.post('/register', async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    const errors = validateRegisterInput({ name, email, password });
    if (errors.length) {
      return res.status(400).json({ message: 'Invalid input', errors });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    const user = await User.create({ email, password, name });
    const token = createToken(user._id);
    return res.status(201).json({ user: user.toJSON(), token });
  } catch (error) {
    return next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    const errors = validateLoginInput({ email, password });
    if (errors.length) {
      return res.status(400).json({ message: 'Invalid input', errors });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = createToken(user._id);
    return res.json({ user: user.toJSON(), token });
  } catch (error) {
    return next(error);
  }
});

router.get('/me', requireAuth, async (req, res) => {
  return res.json({ user: req.user.toJSON() });
});

export default router;
