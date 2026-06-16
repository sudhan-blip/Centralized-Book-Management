const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const { connectDB } = require('./config/database');
const { sequelize } = require('./config/database');
const seedDatabase = require('./config/seed');

// Import routes
const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');
const copyRoutes = require('./routes/copies');
const collegeRoutes = require('./routes/colleges');
const departmentRoutes = require('./routes/departments');
const categoryRoutes = require('./routes/categories');
const locationRoutes = require('./routes/locations');
const faqRoutes = require('./routes/faqs');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

// Middleware
const corsOptions = {
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/copies', copyRoutes);
app.use('/api/colleges', collegeRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error', error: process.env.NODE_ENV === 'development' ? err.message : {} });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  
  // Sync models
  try {
    await sequelize.sync({ force: false });
    console.log('✅ Models synced with database');
  } catch (error) {
    console.error('❌ Model sync error:', error.message);
  }

  // Seed database with sample data
  await seedDatabase();

  app.listen(PORT, () => {
    console.log(`🚀 CLMS Backend Server running on port ${PORT}`);
    console.log(`📚 API available at http://localhost:${PORT}/api`);
  });
};

startServer();

module.exports = app;