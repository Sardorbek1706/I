import express from 'express';
import { register, login, getUsers, getUser, updateUser, deleteUser } from '../controllers/users.controller.js';
import { validate } from '../validation/validator.js';
import { registerSchema, loginSchema } from '../validation/users.validator.js';

const router = express.Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/', getUsers);
router.get('/:userId', getUser);
router.put('/:userId', updateUser);
router.delete('/:userId', deleteUser);

export default router;
