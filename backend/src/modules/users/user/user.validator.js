import Joi from 'joi';

export const updateUser = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'User ID parameter is required'
    })
  }),
  body: Joi.object().keys({
    name: Joi.string().trim(),
    email: Joi.string().email().trim().lowercase(),
    role: Joi.string().valid('user', 'admin')
  }).min(1).messages({
    'object.min': 'At least one field (name, email, or role) must be provided for update'
  })
};

export const getUser = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'User ID parameter is required'
    })
  })
};

export const deleteUser = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'User ID parameter is required'
    })
  })
};
