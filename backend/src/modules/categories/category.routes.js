import express from "express";
import * as categoryController from "./category.controller.js";
import validate from "../../middlewares/validate.middleware.js";
import * as categoryValidator from "./category.validator.js";
import { protect, authorize } from "../users/auth/auth.middleware.js";

const router = express.Router();

router
  .route("/")
  .get(categoryController.getCategories)
  .post(
    protect,
    authorize("admin"),
    validate(categoryValidator.createCategory),
    categoryController.createCategory,
  );

router
  .route("/:id")
  .get(validate(categoryValidator.getCategory), categoryController.getCategory)
  .put(
    protect,
    authorize("admin"),
    validate(categoryValidator.updateCategory),
    categoryController.updateCategory,
  )
  .delete(
    protect,
    authorize("admin"),
    validate(categoryValidator.deleteCategory),
    categoryController.deleteCategory,
  );

export default router;
