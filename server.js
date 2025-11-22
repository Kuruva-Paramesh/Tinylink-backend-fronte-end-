const express = require('express');
const { Pool } = require('pg');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.set('view engine', 'ejs');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Get all links
app.get('/', async (req, res) => {
  const links = await pool.query('SELECT * FROM links ORDER BY id DESC');
  res.render('index', { links: links.rows });
});

// Add new link
app.post('/add', async (req, res) => {
  let { url, code } = req.body;
  if (!code) code = Math.random().toString(36).substring(2, 8); // random 6-char code
  try {
    await pool.query('INSERT INTO links (url, code) VALUES ($1, $2)', [url, code]);
    res.redirect('/');
  } catch (err) {
    res.send('Error: ' + err.message);
  }
});

// Delete link
app.post('/delete/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM links WHERE id=$1', [id]);
  res.redirect('/');
});

// Edit link
app.post('/edit/:id', async (req, res) => {
  const { id } = req.params;
  const { url, code } = req.body;
  try {
    await pool.query('UPDATE links SET url=$1, code=$2 WHERE id=$3', [url, code, id]);
    res.sendStatus(200);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

// Redirect short code and update clicks/last clicked
app.get('/:code', async (req, res) => {
  const { code } = req.params;
  const link = await pool.query('SELECT * FROM links WHERE code=$1', [code]);
  if (link.rows.length > 0) {
    const url = link.rows[0].url;
    await pool.query('UPDATE links SET clicks = clicks + 1, last_clicked = NOW() WHERE code=$1', [code]);
    res.redirect(url);
  } else {
    res.send('Link not found');
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
