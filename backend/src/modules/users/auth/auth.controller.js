import * as authService from './auth.service.js';
import { sendSuccess } from '../../../utils/response.util.js';

/**
 * Handles user registration.
 */
export const register = async (req, res, next) => {
  try {
    const result = await authService.registerUser(req.body);
    return sendSuccess(res, 'User registered successfully', result, 201);
  } catch (error) {
    next(error);
  }
};

/**
 * Handles user login.
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password);
    return sendSuccess(res, 'Login successful', result, 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Gets currently logged-in user profile.
 */
export const getMe = async (req, res, next) => {
  try {
    return sendSuccess(res, 'Profile fetched successfully', req.user, 200);
  } catch (error) {
    next(error);
  }
};
