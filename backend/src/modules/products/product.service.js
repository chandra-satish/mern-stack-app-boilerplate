import Product from './product.model.js';
import Category from '../categories/category.model.js';

/**
 * Creates a new product.
 * @param {object} data - Product data.
 * @param {string} creatorId - Admin User ID who creates the product.
 * @returns {Promise<object>} Created Product.
 */
export const createProduct = async (data, creatorId) => {
  const { name, slug, description, price, stock, category } = data;

  // Verify category exists
  const categoryExists = await Category.findById(category);
  if (!categoryExists) {
    const err = new Error('Product category does not exist');
    err.statusCode = 400;
    throw err;
  }

  const existingSlug = await Product.findOne({ slug });
  if (existingSlug) {
    const err = new Error('Product slug already exists');
    err.statusCode = 400;
    throw err;
  }

  return Product.create({
    name,
    slug,
    description,
    price,
    stock,
    category,
    createdBy: creatorId
  });
};

/**
 * Retrieves all products with filtering options.
 * @param {object} filters - Filtering parameters (category, search, minPrice, maxPrice).
 * @returns {Promise<Array>} List of products.
 */
export const getAllProducts = async (filters = {}) => {
  const query = {};

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.search) {
    query.$or = [
      { name: { $regex: filters.search, $options: 'i' } },
      { description: { $regex: filters.search, $options: 'i' } }
    ];
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    query.price = {};
    if (filters.minPrice !== undefined) query.price.$gte = Number(filters.minPrice);
    if (filters.maxPrice !== undefined) query.price.$lte = Number(filters.maxPrice);
  }

  return Product.find(query)
    .populate('category', 'name slug')
    .populate('createdBy', 'name email');
};

/**
 * Retrieves a single product by ID.
 * @param {string} id - The Product database ID.
 * @returns {Promise<object>} The matching Product populated.
 */
export const getProductById = async (id) => {
  const product = await Product.findById(id)
    .populate('category', 'name slug')
    .populate('createdBy', 'name email');
    
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }
  return product;
};

/**
 * Updates a product's details by ID.
 * @param {string} id - Product ID.
 * @param {object} updateBody - Fields.
 * @returns {Promise<object>} The updated Product.
 */
export const updateProductById = async (id, updateBody) => {
  const product = await getProductById(id);

  if (updateBody.category) {
    const categoryExists = await Category.findById(updateBody.category);
    if (!categoryExists) {
      const error = new Error('Selected category does not exist');
      error.statusCode = 400;
      throw error;
    }
  }

  if (updateBody.slug) {
    const slugExists = await Product.findOne({ slug: updateBody.slug, _id: { $ne: id } });
    if (slugExists) {
      const error = new Error('Product slug is already taken');
      error.statusCode = 400;
      throw error;
    }
  }

  Object.assign(product, updateBody);
  await product.save();
  return product;
};

/**
 * Deletes a product by ID.
 * @param {string} id - Product ID.
 * @returns {Promise<object>} The deleted Product.
 */
export const deleteProductById = async (id) => {
  const product = await getProductById(id);
  await product.deleteOne();
  return product;
};
