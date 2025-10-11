import express from 'express';
import { getBoards, getBoard, createBoard, updateBoard, deleteBoard } from '../controllers/boards.controller.js';
import { validate } from '../validation/validator.js';
import { boardSchema } from '../validation/boards.validator.js';

const router = express.Router();

router.get('/', getBoards);
router.get('/:boardId', getBoard);
router.post('/', validate(boardSchema), createBoard);
router.put('/:boardId', validate(boardSchema), updateBoard);
router.delete('/:boardId', deleteBoard);

export default router;
