// /models/linkModel.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // if using Neon or other cloud Postgres
  }
});

module.exports = pool;
