import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import enquiryRoutes from './routes/enquiry';

// 1. Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kidrove';

// 2. Middleware
app.use(cors()); // Enables cross-origin request sharing for the frontend React app
app.use(express.json()); // Parses incoming JSON bodies

// 3. Connect to MongoDB (non-blocking)
console.log('Connecting to MongoDB...');
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('Successfully connected to MongoDB!'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    console.log('--- WARNING ---');
    console.log('Server is running, but database connection is offline.');
    console.log('Any enquiries will be saved locally to enquiries.json instead.');
    console.log('---------------');
  });

// 4. Mount Routes
app.use('/api/enquiry', enquiryRoutes);

// 5. Basic Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is healthy!' });
});

// 6. Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
