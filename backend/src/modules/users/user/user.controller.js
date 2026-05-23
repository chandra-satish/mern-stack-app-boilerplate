import * as userService from './user.service.js';
import { sendSuccess } from '../../../utils/response.util.js';

/**
 * Gets all registered users.
 */
export const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    return sendSuccess(res, 'Users fetched successfully', users, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Gets user details by ID.
 */
export const getUser = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    return sendSuccess(res, 'User fetched successfully', user, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Updates user details by ID.
 */
export const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUserById(req.params.id, req.body);
    return sendSuccess(res, 'User updated successfully', user, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Deletes user by ID.
 */
export const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUserById(req.params.id);
    return sendSuccess(res, 'User deleted successfully', null, 200);
  } catch (error) {
    next(error);
  }
};
