import Joi from 'joi';

export const taskSchema = Joi.object({
  title: Joi.string().min(1).required(),
  order: Joi.number().integer().min(0).required(),
  description: Joi.string().allow('', null).optional(),
  userId: Joi.number().allow(null).optional(),
  columnId: Joi.number().allow(null).optional(),
});
