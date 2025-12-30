import { Router } from 'express';
import Text from '../models/Text.js';
import { requireAuth } from './middleware.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const texts = await Text.find().sort({ createdAt: -1 }).limit(50);
    return res.json({ texts });
  } catch (error) {
    return next(error);
  }
});

router.get('/random', async (_req, res, next) => {
  try {
    const [text] = await Text.aggregate([{ $sample: { size: 1 } }]);
    if (!text) {
      return res.status(404).json({ message: 'No texts found' });
    }
    return res.json({ text });
  } catch (error) {
    return next(error);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const title = (req.body.title || '').trim();
    const body = (req.body.body || '').trim();
    const difficulty = (req.body.difficulty || 'easy').toLowerCase();
    const language = (req.body.language || 'en').trim();

    const errors = [];
    if (!title || title.length < 3) errors.push('Title must be at least 3 characters');
    if (!body || body.length < 30) errors.push('Body must be at least 30 characters');
    if (!['easy', 'medium', 'hard'].includes(difficulty)) errors.push('Difficulty must be easy, medium, or hard');
    if (!language) errors.push('Language is required');

    if (errors.length) {
      return res.status(400).json({ message: 'Invalid input', errors });
    }

    const text = await Text.create({ title, body, difficulty, language, createdBy: req.user._id });
    return res.status(201).json({ text });
  } catch (error) {
    return next(error);
  }
});

export default router;
