import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Base route for sanity check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'PulseTube backend is running smoothly.' });
});

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://abhisheksah018_db_user:GesFng2gqmxOUuma@youbee.3p71up6.mongodb.net/youbee';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB Database.');
    // Start listening once database connection is established
    app.listen(PORT, () => {
      console.log(`Express server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB database connection error:', err);
    process.exit(1);
  });
