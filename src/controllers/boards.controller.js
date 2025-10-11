import pool from '../config/database.js';

export const getBoards = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const result = await pool.query('SELECT * FROM boards ORDER BY id LIMIT $1 OFFSET $2', [limit, offset]);
    res.json({ success: true, page, limit, data: result.rows });
  } catch (err) {
    next(err);
  }
};

export const getBoard = async (req, res, next) => {
  try {
    const { boardId } = req.params;
    const result = await pool.query('SELECT * FROM boards WHERE id=$1', [boardId]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Board not found' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

export const createBoard = async (req, res, next) => {
  try {
    const { title, columns } = req.body;
    const result = await pool.query('INSERT INTO boards (title, columns) VALUES ($1,$2) RETURNING *', [title, columns]);
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

export const updateBoard = async (req, res, next) => {
  try {
    const { boardId } = req.params;
    const { title, columns } = req.body;
    const result = await pool.query('UPDATE boards SET title=$1, columns=$2 WHERE id=$3 RETURNING *', [title, columns, boardId]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Board not found' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

export const deleteBoard = async (req, res, next) => {
  try {
    const { boardId } = req.params;
    const result = await pool.query('DELETE FROM boards WHERE id=$1 RETURNING id', [boardId]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Board not found' });
    res.json({ success: true, message: 'Board deleted' });
  } catch (err) {
    next(err);
  }
};
