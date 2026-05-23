import express from "express";
import * as productController from "./product.controller.js";
import validate from "../../middlewares/validate.middleware.js";
import * as productValidator from "./product.validator.js";
import { protect, authorize } from "../users/auth/auth.middleware.js";

const router = express.Router();

router
  .route("/")
  .get(validate(productValidator.getProducts), productController.getProducts)
  .post(
    protect,
    authorize("admin"),
    validate(productValidator.createProduct),
    productController.createProduct,
  );

router
  .route("/:id")
  .get(validate(productValidator.getProduct), productController.getProduct)
  .put(
    protect,
    authorize("admin"),
    validate(productValidator.updateProduct),
    productController.updateProduct,
  )
  .delete(
    protect,
    authorize("admin"),
    validate(productValidator.deleteProduct),
    productController.deleteProduct,
  );

export default router;
