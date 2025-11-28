const express = require('express');
const path = require('path');
const Database = require('better-sqlite3');  // ← REPLACED sqlite3
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist')));

// BETTER-SQLITE3 → Works perfectly in Docker (Linux) without any binary issues
const db = new Database('db.sqlite', { verbose: console.log });
const SECRET = 'expense-tracer-secret-2025';

// Create tables if not exist
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT
  );
  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    title TEXT,
    amount REAL,
    category TEXT,
    date TEXT,
    type TEXT DEFAULT 'expense'
  );
  CREATE TABLE IF NOT EXISTS budgets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    category TEXT,
    amount REAL,
    month TEXT
  );
`);

// Register
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    const stmt = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
    const result = stmt.run(name, email, hash);
    const token = jwt.sign({ userId: result.lastInsertRowid }, SECRET);
    res.json({ token, user: { id: result.lastInsertRowid, name, email } });
  } catch (err) {
    res.status(400).json({ error: 'Email already exists' });
  }
});

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  const token = jwt.sign({ userId: user.id }, SECRET);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

// Auth Middleware
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ error: 'Invalid token' });
    req.userId = decoded.userId;
    next();
  });
};

// Expenses
app.get('/api/expenses', auth, (req, res) => {
  const stmt = db.prepare('SELECT * FROM expenses WHERE userId = ? ORDER BY date DESC');
  res.json(stmt.all(req.userId) || []);
});

app.post('/api/expenses', auth, (req, res) => {
  const { title, amount, category, date, type = 'expense' } = req.body;
  const stmt = db.prepare('INSERT INTO expenses (userId, title, amount, category, date, type) VALUES (?, ?, ?, ?, ?, ?)');
  const result = stmt.run(req.userId, title, amount, category, date, type);
  res.json({ id: result.lastInsertRowid });
});

app.put('/api/expenses/:id', auth, (req, res) => {
  const { title, amount, category, date, type } = req.body;
  const stmt = db.prepare('UPDATE expenses SET title=?, amount=?, category=?, date=?, type=? WHERE id=? AND userId=?');
  stmt.run(title, amount, category, date, type, req.params.id, req.userId);
  res.json({ success: true });
});

app.delete('/api/expenses/:id', auth, (req, res) => {
  db.prepare('DELETE FROM expenses WHERE id = ? AND userId = ?').run(req.params.id, req.userId);
  res.json({ success: true });
});

// Budgets
app.get('/api/budgets', auth, (req, res) => {
  const stmt = db.prepare('SELECT * FROM budgets WHERE userId = ?');
  res.json(stmt.all(req.userId) || []);
});

app.post('/api/budgets', auth, (req, res) => {
  const { category, amount, month } = req.body;
  const m = month || new Date().toISOString().slice(0, 7);
  const stmt = db.prepare('INSERT OR REPLACE INTO budgets (userId, category, amount, month) VALUES (?, ?, ?, ?)');
  stmt.run(req.userId, category, amount, m);
  res.json({ success: true });
});

// Serve React App
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

app.listen(3000, () => {
  console.log('Expense Tracer Running → http://localhost:3000');
});