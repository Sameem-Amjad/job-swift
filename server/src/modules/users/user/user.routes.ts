import express from "express";
import {
  deleteProfile,
  getAll,
  getUserById,
  getMyProfile,
  login,
  updateUserProfile,
  registerUser,
  verifyEmail,
} from "./user.controller";
import { isAuthenticated } from "../../../middlewares/auth";

const router = express.Router();
 

router.route("/").get(getAll).post(registerUser);

router.route("/verify-email").post(verifyEmail);
router.route("/me").get(isAuthenticated, getMyProfile);
router.route("/login").post(login);
router
  .route("/:id")
  .delete(deleteProfile)
  .put(updateUserProfile)
  .get(getUserById);

export default router;
