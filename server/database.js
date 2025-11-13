const mysql = require('mysql2/promise');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'color_pik_reservations',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Initialize database and tables
async function initializeDatabase() {
  try {
    // Create database if it doesn't exist
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'color_pik_reservations'}\``);
    console.log('Database created or already exists');
    await connection.end();

    // Create reservations table
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS reservations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        country VARCHAR(100) NOT NULL,
        price VARCHAR(50) NOT NULL,
        reservation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
        INDEX idx_email (email),
        INDEX idx_country (country),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;

    await pool.execute(createTableQuery);
    console.log('Reservations table created or already exists');

    // Create contact messages table
    const createContactTableQuery = `
      CREATE TABLE IF NOT EXISTS contact_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        message TEXT NOT NULL,
        submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
        INDEX idx_email (email),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;

    await pool.execute(createContactTableQuery);
    console.log('Contact messages table created or already exists');

  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

// Reservation functions
async function createReservation(reservationData) {
  const { firstName, lastName, email, country, price } = reservationData;
  
  try {
    const query = `
      INSERT INTO reservations (first_name, last_name, email, country, price, status) 
      VALUES (?, ?, ?, ?, ?, 'confirmed')
    `;
    
    const [result] = await pool.execute(query, [firstName, lastName, email, country, price]);
    return {
      id: result.insertId,
      ...reservationData,
      status: 'confirmed'
    };
  } catch (error) {
    console.error('Error creating reservation:', error);
    throw error;
  }
}

async function getReservations() {
  try {
    const query = 'SELECT * FROM reservations ORDER BY reservation_date DESC';
    const [rows] = await pool.execute(query);
    return rows;
  } catch (error) {
    console.error('Error getting reservations:', error);
    throw error;
  }
}

async function getReservationById(id) {
  try {
    const query = 'SELECT * FROM reservations WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  } catch (error) {
    console.error('Error getting reservation by ID:', error);
    throw error;
  }
}

// Contact message functions
async function createContactMessage(messageData) {
  const { fname, lname, email, phone, message } = messageData;
  
  try {
    const query = `
      INSERT INTO contact_messages (first_name, last_name, email, phone, message) 
      VALUES (?, ?, ?, ?, ?)
    `;
    
    const [result] = await pool.execute(query, [fname, lname, email, phone, message]);
    return {
      id: result.insertId,
      ...messageData
    };
  } catch (error) {
    console.error('Error creating contact message:', error);
    throw error;
  }
}

async function getContactMessages() {
  try {
    const query = 'SELECT * FROM contact_messages ORDER BY submission_date DESC';
    const [rows] = await pool.execute(query);
    return rows;
  } catch (error) {
    console.error('Error getting contact messages:', error);
    throw error;
  }
}

module.exports = {
  pool,
  initializeDatabase,
  createReservation,
  getReservations,
  getReservationById,
  createContactMessage,
  getContactMessages
};