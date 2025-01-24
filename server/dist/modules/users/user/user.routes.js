"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("./user.controller");
const auth_1 = require("../../../middlewares/auth");
const router = express_1.default.Router();
router.route("/").get(user_controller_1.getAll).post(user_controller_1.registerUser);
router.route("/verify-email").post(user_controller_1.verifyEmail);
router.route("/me").get(auth_1.isAuthenticated, user_controller_1.getMyProfile);
router.route("/login").post(user_controller_1.login);
router
    .route("/:id")
    .delete(user_controller_1.deleteProfile)
    .put(user_controller_1.updateUserProfile)
    .get(user_controller_1.getUserById);
exports.default = router;
//# sourceMappingURL=user.routes.js.map