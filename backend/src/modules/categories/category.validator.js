import Joi from 'joi';

export const createCategory = {
  body: Joi.object().keys({
    name: Joi.string().required().trim().messages({
      'string.empty': 'Category name cannot be empty',
      'any.required': 'Category name is required'
    }),
    slug: Joi.string().required().trim().lowercase().messages({
      'string.empty': 'Category slug cannot be empty',
      'any.required': 'Category slug is required'
    }),
    description: Joi.string().trim().allow('')
  })
};

export const updateCategory = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'Category ID parameter is required'
    })
  }),
  body: Joi.object().keys({
    name: Joi.string().trim(),
    slug: Joi.string().trim().lowercase(),
    description: Joi.string().trim().allow('')
  }).min(1).messages({
    'object.min': 'At least one field (name, slug, or description) must be provided for update'
  })
};

export const getCategory = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'Category ID parameter is required'
    })
  })
};

export const deleteCategory = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'Category ID parameter is required'
    })
  })
};
