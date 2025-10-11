import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import setupRoutes from './routes/setup.routes.js';
import usersRoutes from './routes/users.routes.js';
import boardsRoutes from './routes/boards.routes.js';
import tasksRoutes from './routes/tasks.routes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.use('/', setupRoutes);
app.use('/users', usersRoutes);
app.use('/boards', boardsRoutes);
app.use('/boards', tasksRoutes);
app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

app.use(errorHandler);

export default app;
