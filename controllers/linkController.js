const pool = require('../models/linkModel'); // your Postgres pool

// Get all links
async function getLinks(req, res) {
  try {
    const result = await pool.query('SELECT * FROM links ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error in getLinks:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

// Create new link
async function createLink(req, res) {
  const { url, code } = req.body;
  try {
    console.log('Adding URL:', url, 'Code:', code);

    // Check if code already exists
    const existing = await pool.query('SELECT * FROM links WHERE code=$1', [code]);
    if (existing.rows.length) return res.status(409).json({ error: 'Code already exists' });

    // If no custom code provided, generate one
    const finalCode = code || Math.random().toString(36).substring(2, 8);

    // Insert into database
    await pool.query('INSERT INTO links(code, url) VALUES($1, $2)', [finalCode, url]);

    res.status(201).json({ message: 'Link created', code: finalCode, url });
  } catch (err) {
    console.error('Error in createLink:', err); // <-- real DB error
    res.status(500).json({ error: 'Server error' });
  }
}

// Get stats for a single code
async function getLink(req, res) {
  const { code } = req.params;
  try {
    const result = await pool.query('SELECT * FROM links WHERE code=$1', [code]);
    if (!result.rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error in getLink:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

// Delete a link
async function deleteLink(req, res) {
  const { code } = req.params;
  try {
    await pool.query('DELETE FROM links WHERE code=$1', [code]);
    res.json({ message: 'Link deleted' });
  } catch (err) {
    console.error('Error in deleteLink:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { getLinks, createLink, getLink, deleteLink };
