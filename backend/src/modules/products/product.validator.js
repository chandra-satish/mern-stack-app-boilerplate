import Joi from 'joi';

export const createProduct = {
  body: Joi.object().keys({
    name: Joi.string().required().trim().messages({
      'string.empty': 'Product name cannot be empty',
      'any.required': 'Product name is required'
    }),
    slug: Joi.string().required().trim().lowercase().messages({
      'string.empty': 'Product slug cannot be empty',
      'any.required': 'Product slug is required'
    }),
    description: Joi.string().required().trim().messages({
      'string.empty': 'Product description cannot be empty',
      'any.required': 'Product description is required'
    }),
    price: Joi.number().required().min(0).messages({
      'number.min': 'Product price cannot be negative',
      'any.required': 'Product price is required'
    }),
    stock: Joi.number().required().min(0).messages({
      'number.min': 'Product stock cannot be negative',
      'any.required': 'Product stock is required'
    }),
    category: Joi.string().required().messages({
      'any.required': 'Product category references ID is required'
    })
  })
};

export const updateProduct = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'Product ID parameter is required'
    })
  }),
  body: Joi.object().keys({
    name: Joi.string().trim(),
    slug: Joi.string().trim().lowercase(),
    description: Joi.string().trim(),
    price: Joi.number().min(0),
    stock: Joi.number().min(0),
    category: Joi.string()
  }).min(1).messages({
    'object.min': 'At least one field must be provided for update'
  })
};

export const getProducts = {
  query: Joi.object().keys({
    category: Joi.string(),
    search: Joi.string().allow(''),
    minPrice: Joi.number().min(0),
    maxPrice: Joi.number().min(0)
  })
};

export const getProduct = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'Product ID parameter is required'
    })
  })
};

export const deleteProduct = {
  params: Joi.object().keys({
    id: Joi.string().required().messages({
      'any.required': 'Product ID parameter is required'
    })
  })
};
