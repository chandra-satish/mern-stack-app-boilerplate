import Category from './category.model.js';

/**
 * Creates a new category.
 * @param {object} data - Category data.
 * @returns {Promise<object>} Created Category.
 */
export const createCategory = async (data) => {
  const { name, slug, description } = data;
  
  const existingName = await Category.findOne({ name });
  if (existingName) {
    const err = new Error('Category name already exists');
    err.statusCode = 400;
    throw err;
  }

  const existingSlug = await Category.findOne({ slug });
  if (existingSlug) {
    const err = new Error('Category slug already exists');
    err.statusCode = 400;
    throw err;
  }

  return Category.create({ name, slug, description });
};

/**
 * Retrieves all categories.
 * @returns {Promise<Array>} List of categories.
 */
export const getAllCategories = async () => {
  return Category.find({});
};

/**
 * Retrieves a single category by ID.
 * @param {string} id - The Category database ID.
 * @returns {Promise<object>} The matching Category.
 */
export const getCategoryById = async (id) => {
  const category = await Category.findById(id);
  if (!category) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }
  return category;
};

/**
 * Updates a category's details by ID.
 * @param {string} id - Category ID.
 * @param {object} updateBody - Fields.
 * @returns {Promise<object>} The updated Category.
 */
export const updateCategoryById = async (id, updateBody) => {
  const category = await getCategoryById(id);

  if (updateBody.name) {
    const nameExists = await Category.findOne({ name: updateBody.name, _id: { $ne: id } });
    if (nameExists) {
      const error = new Error('Category name is already taken');
      error.statusCode = 400;
      throw error;
    }
  }

  if (updateBody.slug) {
    const slugExists = await Category.findOne({ slug: updateBody.slug, _id: { $ne: id } });
    if (slugExists) {
      const error = new Error('Category slug is already taken');
      error.statusCode = 400;
      throw error;
    }
  }

  Object.assign(category, updateBody);
  await category.save();
  return category;
};

/**
 * Deletes a category by ID.
 * @param {string} id - Category ID.
 * @returns {Promise<object>} The deleted Category.
 */
export const deleteCategoryById = async (id) => {
  const category = await getCategoryById(id);
  await category.deleteOne();
  return category;
};
