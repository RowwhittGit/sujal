import express from 'express';
import router from './routes/itemRoutes.js';
import dotenv from "dotenv";
import connectDB from './config/db.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());
connectDB();

// Main Resource Routes
app.use('/api/items', router);

// Simple health check or root route
app.get('/', (req, res) => {
  res.send('Welcome to the Basic CRUD API!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
