import Joi from 'joi';

export const register = {
  body: Joi.object().keys({
    name: Joi.string().required().trim().messages({
      'string.empty': 'Name cannot be empty',
      'any.required': 'Name is required'
    }),
    email: Joi.string().required().email().trim().lowercase().messages({
      'string.empty': 'Email cannot be empty',
      'string.email': 'Email must be a valid email address',
      'any.required': 'Email is required'
    }),
    password: Joi.string().required().min(6).messages({
      'string.empty': 'Password cannot be empty',
      'string.min': 'Password must be at least 6 characters long',
      'any.required': 'Password is required'
    }),
    role: Joi.string().valid('user', 'admin')
  })
};

export const login = {
  body: Joi.object().keys({
    email: Joi.string().required().email().trim().lowercase().messages({
      'string.empty': 'Email cannot be empty',
      'string.email': 'Email must be a valid email address',
      'any.required': 'Email is required'
    }),
    password: Joi.string().required().messages({
      'string.empty': 'Password cannot be empty',
      'any.required': 'Password is required'
    })
  })
};
