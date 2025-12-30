import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import textRoutes from './routes/texts.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'Typing app API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/texts', textRoutes);

app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  const payload = { message: err.message || 'Server error' };
  if (err.errors) payload.errors = err.errors;
  res.status(status).json(payload);
});

async function start() {
  try {
    if (!process.env.MONGO_URI) {
      console.warn('⚠️ MONGO_URI not set - MongoDB connection skipped');
      console.warn('⚠️ API will work with limited functionality');
    } else {
      try {
        await mongoose.connect(process.env.MONGO_URI, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
          serverSelectionTimeoutMS: 5000, // Fail fast
        });
        console.log('✅ MongoDB connected successfully');
      } catch (dbError) {
        console.error('❌ MongoDB connection failed:', dbError.message);
        console.warn('⚠️ Server will start without database (limited functionality)');
      }
    }

    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 API Status: http://localhost:${PORT}/`);
      console.log(`🔐 Auth: http://localhost:${PORT}/api/auth`);
      console.log(`📝 Texts: http://localhost:${PORT}/api/texts\n`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

start();
