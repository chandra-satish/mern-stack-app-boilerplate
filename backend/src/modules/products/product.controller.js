import * as productService from './product.service.js';
import { sendSuccess } from '../../utils/response.util.js';

/**
 * Handles creating a new product.
 */
export const createProduct = async (req, res, next) => {
  try {
    const creatorId = req.user._id;
    const result = await productService.createProduct(req.body, creatorId);
    return sendSuccess(res, 'Product created successfully', result, 201);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles fetching all products.
 */
export const getProducts = async (req, res, next) => {
  try {
    const filters = {
      category: req.query.category,
      search: req.query.search,
      minPrice: req.query.minPrice,
      maxPrice: req.query.maxPrice
    };
    const results = await productService.getAllProducts(filters);
    return sendSuccess(res, 'Products fetched successfully', results, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles fetching a single product by ID.
 */
export const getProduct = async (req, res, next) => {
  try {
    const result = await productService.getProductById(req.params.id);
    return sendSuccess(res, 'Product fetched successfully', result, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles updating a product by ID.
 */
export const updateProduct = async (req, res, next) => {
  try {
    const result = await productService.updateProductById(req.params.id, req.body);
    return sendSuccess(res, 'Product updated successfully', result, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles deleting a product by ID.
 */
export const deleteProduct = async (req, res, next) => {
  try {
    await productService.deleteProductById(req.params.id);
    return sendSuccess(res, 'Product deleted successfully', null, 200);
  } catch (error) {
    next(error);
  }
};
