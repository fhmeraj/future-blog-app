
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import blogRoutes from './routes/blogRoutes.js';
import seedDatabase from './utils/seeder.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use('/blogs', blogRoutes);

// Seed Database (Optional: Run on start)
seedDatabase();

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
