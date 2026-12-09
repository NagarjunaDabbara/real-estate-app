require('dotenv').config();
const express = require('express');
const cors = require('cors');         // <-- 1. Import cors
const connectDB = require('./config/db');

const propertyRoutes = require('./routes/propertyRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
connectDB();
  app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));         // <-- 2. USE cors BEFORE json
app.use(express.json());

app.use('/api/properties', propertyRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Real Estate API!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});