const mysql = require('mysql2');
require('dotenv').config();

const conn = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'placement_tracker',
  port: process.env.DB_PORT || 3306
});

conn.connect((err) => {
  if (err) {
    console.error('DB connect error:', err.code, err.message);
    process.exit(1);
  }
  console.log('DB connected OK');
  conn.end();
});