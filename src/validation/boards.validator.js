import Joi from 'joi';

export const boardSchema = Joi.object({
  title: Joi.string().min(1).required(),
  columns: Joi.array().items(Joi.object()).optional(),
});
