const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const extraOrigins = (process.env.CORS_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
app.use(cors({
  origin: ['https://dj-kach.netlify.app', 'http://localhost:3000', 'http://localhost:5173', ...extraOrigins],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test database connection
db.query('SELECT 1', (err) => {
  if (err) console.error('Error connecting to database:', err.code || err.message);
  else console.log('Connected to MySQL database');
});

// Visitors' details are only readable with the admin token. With no token set, nobody can read them.
const requireAdmin = (req, res, next) => {
  const token = process.env.ADMIN_TOKEN;
  if (token && req.get('x-admin-token') === token) return next();
  res.status(401).json({ error: 'Not authorised' });
};

// API Routes

// GET - Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'DJ Kach API is running' });
});

// POST - Submit contact form
app.post('/api/contact', (req, res) => {
  const { name, email, phone, company, subject, message } = req.body;
  const query = 'INSERT INTO contacts (name, email, phone, company, subject, message) VALUES (?, ?, ?, ?, ?, ?)';
  
  db.query(query, [name, email, phone, company, subject, message], (err, result) => {
    if (err) {
      console.error('Error submitting contact form:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ id: result.insertId, message: 'Contact form submitted successfully' });
  });
});

// GET - Get all contacts
app.get('/api/contacts', requireAdmin, (req, res) => {
  const query = 'SELECT * FROM contacts ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching contacts:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// POST - Create new booking
app.post('/api/bookings', (req, res) => {
  const { name, email, phone, event_type, event_date, event_time, venue, message } = req.body || {};
  if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'A name and a valid email are required' });
  }
  const query = 'INSERT INTO bookings (name, email, phone, event_type, event_date, event_time, venue, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
  
  db.query(query, [name, email, phone, event_type, event_date, event_time, venue, message], (err, result) => {
    if (err) {
      console.error('Error creating booking:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ id: result.insertId, message: 'Booking created successfully' });
  });
});

// GET - Get all bookings
app.get('/api/bookings', requireAdmin, (req, res) => {
  const query = 'SELECT * FROM bookings ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching bookings:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// RSVP - Event RSVP form
app.post('/api/rsvp', (req, res) => {
  const { first_name, last_name, email, phone, how_heard, attending_with, expectations, prayer_followup } = req.body;
  const query = 'INSERT INTO rsvps (first_name, last_name, email, phone, how_heard, attending_with, expectations, prayer_followup) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
  db.query(query, [first_name, last_name, email, phone, how_heard, attending_with, expectations, prayer_followup], (err, result) => {
    if (err) {
      console.error('Error submitting RSVP:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ id: result.insertId, message: 'RSVP submitted successfully' });
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.originalUrl });
});

// Vercel imports the app; anywhere else it listens on a port.
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app; 