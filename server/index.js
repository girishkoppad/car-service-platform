const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = 'autoaid-secret-key-change-in-production';

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./autoaid.db', (err) => {
  if (err) console.error(err.message);
  console.log('Connected to AutoAid database.');
});

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    password TEXT NOT NULL,
    role TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Create default admin user (password: admin123)
  db.run(`INSERT OR IGNORE INTO users (id, name, email, phone, password, role) 
    VALUES (1, 'Admin User', 'admin@autoaid.com', '+1234567890', 
    '$2a$10$m11ZlP9RMR.f9baV8h4snOnSUjnmBX63Dxk/Roj4TnoCpTcI68mL.', 'admin')`);

  db.run(`CREATE TABLE IF NOT EXISTS mechanics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    license_number TEXT,
    verification_status TEXT DEFAULT 'pending',
    rating REAL DEFAULT 5.0,
    completed_jobs INTEGER DEFAULT 0,
    earnings REAL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS service_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    mechanic_id INTEGER,
    service_type TEXT,
    location TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (mechanic_id) REFERENCES mechanics (id)
  )`);
});

// Auth middleware
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Register
app.post('/api/register', async (req, res) => {
  const { name, email, phone, password, role, licenseNumber } = req.body;
  
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, hashedPassword, role],
      function(err) {
        if (err) {
          console.error('Registration error:', err);
          return res.status(400).json({ error: 'Email already exists' });
        }
        
        const userId = this.lastID;
        
        if (role === 'mechanic') {
          db.run(
            'INSERT INTO mechanics (user_id, license_number) VALUES (?, ?)',
            [userId, licenseNumber],
            (err) => {
              if (err) console.error('Mechanic insert error:', err);
            }
          );
        }
        
        const token = jwt.sign({ id: userId, email, role }, JWT_SECRET);
        res.json({ token, user: { id: userId, name, email, role } });
      }
    );
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Server error' });
    }
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    
    try {
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });
      
      const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  });
});

// Get all users (admin only)
app.get('/api/users', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') return res.sendStatus(403);
  
  db.all('SELECT id, name, email, phone, role, created_at FROM users', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Get all mechanics
app.get('/api/mechanics', authenticateToken, (req, res) => {
  db.all(`
    SELECT m.*, u.name, u.email, u.phone 
    FROM mechanics m 
    JOIN users u ON m.user_id = u.id
  `, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Update mechanic verification
app.put('/api/mechanics/:id/verify', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') return res.sendStatus(403);
  
  const { status } = req.body;
  db.run(
    'UPDATE mechanics SET verification_status = ? WHERE id = ?',
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Mechanic verification updated' });
    }
  );
});

const server = app.listen(PORT, () => {
  console.log(`AutoAid server running on http://localhost:${PORT}`);
  console.log('\n=== Default Test Account ===');
  console.log('Admin: admin@autoaid.com / admin123');
  console.log('============================\n');
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please free the port or set a different PORT environment variable.`);
    process.exit(1);
  }
  console.error('Server error:', err);
  process.exit(1);
});
