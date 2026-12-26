require('dotenv').config();
const mysql = require('mysql2');

const host = process.env.DB_HOST || 'localhost';

module.exports = mysql.createPool({
  host,
  // Hosted databases such as TiDB require TLS. A database on this computer does not use it.
  ssl: /^(localhost|127\.)/.test(host) ? undefined : { minVersion: 'TLSv1.2', rejectUnauthorized: true },
  idleTimeout: 60000,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'dj_kach_db',
  connectionLimit: 5,
  enableKeepAlive: true
});
