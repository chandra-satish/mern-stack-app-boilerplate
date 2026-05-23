import User from "./user.model.js";

/**
 * Retrieves all users from the database.
 * @returns {Promise<Array>} Array of users.
 */
export const getAllUsers = async () => {
  return User.find({});
};

/**
 * Retrieves a user by their ID.
 * @param {string} id - The database User ID.
 * @returns {Promise<object>} The matching User document.
 */
export const getUserById = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }
  return user;
};

/**
 * Updates a user's details by ID.
 * @param {string} id - User ID.
 * @param {object} updateBody - Fields.
 * @returns {Promise<object>} The updated User.
 */
export const updateUserById = async (id, updateBody) => {
  const user = await getUserById(id);

  if (updateBody.email) {
    const emailExists = await User.findOne({
      email: updateBody.email,
      _id: { $ne: id },
    });
    if (emailExists) {
      const error = new Error("Email is already taken by another user");
      error.statusCode = 400;
      throw error;
    }
  }

  Object.assign(user, updateBody);
  await user.save();
  return user;
};

/**
 * Deletes a user by ID.
 * @param {string} id - User ID.
 * @returns {Promise<object>} The deleted User.
 */
export const deleteUserById = async (id) => {
  const user = await getUserById(id);
  await user.deleteOne();
  return user;
};
