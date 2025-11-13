const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage for demo mode
let reservations = [];
let contactMessages = [];
let reservationIdCounter = 1;
let messageIdCounter = 1;

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running', mode: 'demo' });
});

// Reservation endpoints
app.post('/api/reservations', async (req, res) => {
  try {
    const { firstName, lastName, email, country, price } = req.body;
    
    // Validate required fields
    if (!firstName || !lastName || !email || !country || !price) {
      return res.status(400).json({ 
        error: 'Missing required fields', 
        message: 'Please fill in all required fields' 
      });
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        error: 'Invalid email format', 
        message: 'Please enter a valid email address' 
      });
    }
    
    // Create reservation (in-memory for demo)
    const reservation = {
      id: reservationIdCounter++,
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email.trim().toLowerCase(),
      country: country.trim(),
      price: price.trim(),
      reservation_date: new Date().toISOString(),
      status: 'confirmed'
    };
    
    reservations.unshift(reservation);
    
    res.status(201).json({
      success: true,
      message: 'Reservation created successfully',
      reservation
    });
    
  } catch (error) {
    console.error('Error creating reservation:', error);
    res.status(500).json({ 
      error: 'Internal server error', 
      message: 'An error occurred while creating your reservation. Please try again.' 
    });
  }
});

app.get('/api/reservations', async (req, res) => {
  try {
    res.json({
      success: true,
      reservations: reservations
    });
  } catch (error) {
    console.error('Error getting reservations:', error);
    res.status(500).json({ 
      error: 'Internal server error', 
      message: 'An error occurred while retrieving reservations' 
    });
  }
});

app.get('/api/reservations/:id', async (req, res) => {
  try {
    const reservation = reservations.find(r => r.id === parseInt(req.params.id));
    if (!reservation) {
      return res.status(404).json({ 
        error: 'Reservation not found', 
        message: 'No reservation found with the provided ID' 
      });
    }
    res.json({
      success: true,
      reservation
    });
  } catch (error) {
    console.error('Error getting reservation by ID:', error);
    res.status(500).json({ 
      error: 'Internal server error', 
      message: 'An error occurred while retrieving the reservation' 
    });
  }
});

// Contact message endpoints
app.post('/api/contact', async (req, res) => {
  try {
    const { fname, lname, email, phone, message } = req.body;
    
    // Validate required fields
    if (!fname || !lname || !email || !message) {
      return res.status(400).json({ 
        error: 'Missing required fields', 
        message: 'Please fill in all required fields' 
      });
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        error: 'Invalid email format', 
        message: 'Please enter a valid email address' 
      });
    }
    
    // Create contact message (in-memory for demo)
    const contactMessage = {
      id: messageIdCounter++,
      first_name: fname.trim(),
      last_name: lname.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : null,
      message: message.trim(),
      submission_date: new Date().toISOString(),
      status: 'unread'
    };
    
    contactMessages.unshift(contactMessage);
    
    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      contactMessage
    });
    
  } catch (error) {
    console.error('Error creating contact message:', error);
    res.status(500).json({ 
      error: 'Internal server error', 
      message: 'An error occurred while sending your message. Please try again.' 
    });
  }
});

app.get('/api/contact', async (req, res) => {
  try {
    res.json({
      success: true,
      messages: contactMessages
    });
  } catch (error) {
    console.error('Error getting contact messages:', error);
    res.status(500).json({ 
      error: 'Internal server error', 
      message: 'An error occurred while retrieving messages' 
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ 
    error: 'Internal server error', 
    message: 'An unexpected error occurred' 
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found', 
    message: 'The requested route does not exist' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log('Server running in DEMO mode (no MySQL database)');
});