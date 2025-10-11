import express from 'express';
import { getTasks, getTask, createTask, updateTask, deleteTask } from '../controllers/tasks.controller.js';
import { validate } from '../validation/validator.js';
import { taskSchema } from '../validation/tasks.validator.js';

const router = express.Router();

router.get('/:boardId/tasks', getTasks);
router.get('/:boardId/tasks/:taskId', getTask);
router.post('/:boardId/tasks', validate(taskSchema), createTask);
router.put('/:boardId/tasks/:taskId', validate(taskSchema), updateTask);
router.delete('/:boardId/tasks/:taskId', deleteTask);

export default router;
