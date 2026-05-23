import { verifyToken } from "../../../utils/token.util.js";
import User from "../user/user.model.js";
import { sendError } from "../../../utils/response.util.js";

/**
 * Protect routes - Verifies JWT from Request Header and mounts user object to request.
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return sendError(res, "Not authorized to access this resource", 401);
    }

    const decoded = verifyToken(token);

    const user = await User.findById(decoded.id);
    if (!user) {
      return sendError(
        res,
        "The user belonging to this token no longer exists",
        401,
      );
    }

    req.user = user;
    next();
  } catch (error) {
    return sendError(res, "Not authorized to access this resource", 401);
  }
};

/**
 * Authorize roles - Limits routes to specified user roles (e.g. 'admin').
 * @param {...string} roles - Approved roles.
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendError(
        res,
        `User role '${req.user ? req.user.role : "none"}' is not authorized to access this resource`,
        403,
      );
    }
    next();
  };
};
