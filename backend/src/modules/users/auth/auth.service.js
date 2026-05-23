import User from "../user/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../../../config/config.js";

/**
 * Registers a new user.
 * @param {object} data - User data { name, email, password }.
 * @returns {object} created user (without password).
 */
export const registerUser = async (data) => {
  const { name, email, password } = data;
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error("User already exists");
    err.statusCode = 400;
    throw err;
  }
  const user = await User.create({ name, email, password });
  const userObj = user.toObject();
  delete userObj.password;
  return userObj;
};

/**
 * Logs in a user and returns a signed JWT.
 */
export const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    const err = new Error("Invalid credentials");
    err.statusCode = 401;
    throw err;
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    const err = new Error("Invalid credentials");
    err.statusCode = 401;
    throw err;
  }
  const token = jwt.sign({ id: user._id }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
  const userObj = user.toObject();
  delete userObj.password;
  return { token, user: userObj };
};
