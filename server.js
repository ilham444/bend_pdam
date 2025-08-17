// pdam-backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const pelangganRoutes = require('./routes/pelangganRoutes');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Menyajikan file statis dari folder 'uploads' agar bisa diakses dari browser
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/pelanggan', pelangganRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});