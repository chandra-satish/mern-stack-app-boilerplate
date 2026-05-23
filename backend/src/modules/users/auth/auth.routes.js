import express from "express";
import * as authController from "./auth.controller.js";
import validate from "../../../middlewares/validate.middleware.js";
import * as authValidator from "./auth.validator.js";
import { protect } from "./auth.middleware.js";

const router = express.Router();

router.post(
  "/register",
  validate(authValidator.register),
  authController.register,
);
router.post("/login", validate(authValidator.login), authController.login);
router.get("/me", protect, authController.getMe);

export default router;
