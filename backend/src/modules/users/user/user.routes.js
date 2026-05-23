import express from "express";
import * as userController from "./user.controller.js";
import validate from "../../../middlewares/validate.middleware.js";
import * as userValidator from "./user.validator.js";
import { protect, authorize } from "../auth/auth.middleware.js";

const router = express.Router();

// All user routes require authentication
router.use(protect);

router.route("/").get(authorize("admin"), userController.getUsers);

router
  .route("/:id")
  .get(validate(userValidator.getUser), userController.getUser)
  .put(validate(userValidator.updateUser), userController.updateUser)
  .delete(validate(userValidator.deleteUser), userController.deleteUser);

export default router;
