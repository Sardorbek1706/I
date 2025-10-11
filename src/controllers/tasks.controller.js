import pool from '../config/database.js';

export const getTasks = async (req, res, next) => {
  try {
    const { boardId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const result = await pool.query('SELECT * FROM tasks WHERE "boardId"=$1 ORDER BY id LIMIT $2 OFFSET $3', [boardId, limit, offset]);
    res.json({ success: true, page, limit, data: result.rows });
  } catch (err) {
    next(err);
  }
};

export const getTask = async (req, res, next) => {
  try {
    const { boardId, taskId } = req.params;
    const result = await pool.query('SELECT * FROM tasks WHERE "boardId"=$1 AND id=$2', [boardId, taskId]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { boardId } = req.params;
    const { title, order, description, userId, columnId } = req.body;
    const result = await pool.query(
      'INSERT INTO tasks (title, "order", description, "userId", "boardId", "columnId") VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [title, order, description, userId, boardId, columnId]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const { boardId, taskId } = req.params;
    const { title, order, description, userId, columnId } = req.body;
    const result = await pool.query(
      'UPDATE tasks SET title=$1, "order"=$2, description=$3, "userId"=$4, "columnId"=$5 WHERE "boardId"=$6 AND id=$7 RETURNING *',
      [title, order, description, userId, columnId, boardId, taskId]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const { boardId, taskId } = req.params;
    const result = await pool.query('DELETE FROM tasks WHERE "boardId"=$1 AND id=$2 RETURNING id', [boardId, taskId]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};
