import express from 'express';
import fs from 'fs';
import path from 'path';
import pool from '../config/database.js';

const router = express.Router();

router.post('/setUp', async (req, res, next) => {
  try {
    const sql = fs.readFileSync(path.resolve('src/config/database.sql'), 'utf8');
    await pool.query(sql);
    res.json({ success: true, message: 'Tables created (if not exist)' });
  } catch (err) {
    next(err);
  }
});

export default router;
