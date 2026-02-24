const express = require('express');
const connectDB = require('./src/config/database');
const errorHandler = require('./src/middlewares/errorHandler');
const { port } = require('./src/config/env');

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get('/', (req, res) => {
  res.json({ message: ' Pharma SaaS API is running!' });
});

// Error Handler - لازم يكون آخر حاجة
app.use(errorHandler);

// Start Server
const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(` Server running on http://localhost:${port}`);
  });
};

startServer();