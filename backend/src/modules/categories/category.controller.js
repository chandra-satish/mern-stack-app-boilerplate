import * as categoryService from './category.service.js';
import { sendSuccess } from '../../utils/response.util.js';

/**
 * Handles creating a new category.
 */
export const createCategory = async (req, res, next) => {
  try {
    const result = await categoryService.createCategory(req.body);
    return sendSuccess(res, 'Category created successfully', result, 201);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles fetching all categories.
 */
export const getCategories = async (req, res, next) => {
  try {
    const results = await categoryService.getAllCategories();
    return sendSuccess(res, 'Categories fetched successfully', results, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles fetching a single category by ID.
 */
export const getCategory = async (req, res, next) => {
  try {
    const result = await categoryService.getCategoryById(req.params.id);
    return sendSuccess(res, 'Category fetched successfully', result, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles updating a category by ID.
 */
export const updateCategory = async (req, res, next) => {
  try {
    const result = await categoryService.updateCategoryById(req.params.id, req.body);
    return sendSuccess(res, 'Category updated successfully', result, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles deleting a category by ID.
 */
export const deleteCategory = async (req, res, next) => {
  try {
    await categoryService.deleteCategoryById(req.params.id);
    return sendSuccess(res, 'Category deleted successfully', null, 200);
  } catch (error) {
    next(error);
  }
};
