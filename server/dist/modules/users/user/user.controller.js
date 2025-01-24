"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = exports.updateUserProfile = exports.updateMyProfile = exports.getByIdService = exports.deleteProfile = exports.getMyProfile = exports.login = exports.verifyEmail = exports.registerUser = exports.getAll = void 0;
const user_service_1 = require("./user.service");
const user_model_1 = require("./user.model");
const error_1 = require("../../../middlewares/error");
const utility_class_1 = __importDefault(require("../../../utils/utility-class"));
const sendEmail_1 = __importDefault(require("../../../utils/sendEmail"));
exports.getAll = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield (0, user_service_1.getAllService)();
    return res.send({ succes: true, users });
}));
exports.registerUser = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password, confirmPassword } = req.body;
    // Validate password and confirmPassword match
    if (password !== confirmPassword) {
        return res.status(400).json({
            success: false,
            message: "Password and Confirm Password do not match.",
        });
    }
    // Call createService to create a new user
    const { token, user, verificationCode } = yield (0, user_service_1.createService)(req.body);
    // Send verification email using sendEmail
    const emailSubject = "Verify Your Email";
    const emailText = `Your verification code is: ${verificationCode}`;
    yield (0, sendEmail_1.default)({ to: user.email, subject: emailSubject, text: emailText });
    return res.status(201).json({
        success: true,
        message: "User registered successfully. Verification code sent to email.",
        token: token,
        user: { id: user._id, email: user.email },
    });
}));
exports.verifyEmail = (0, error_1.TryCatch)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, code } = req.body;
    yield (0, user_service_1.verifyEmailService)(email, code);
    return res.status(200).json({
        success: true,
        message: "Email verified successfully.",
    });
}));
exports.login = (0, error_1.TryCatch)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const token = yield (0, user_service_1.loginService)(req.body);
    return res.status(201).json({ token, success: true });
}));
exports.getMyProfile = (0, error_1.TryCatch)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const profiledata = req.user;
    console.log("hehe:", profiledata === null || profiledata === void 0 ? void 0 : profiledata.id);
    const user = yield (0, user_service_1.getMyDetails)(profiledata === null || profiledata === void 0 ? void 0 : profiledata.id);
    return res.status(201).json({ user, success: true });
}));
exports.deleteProfile = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = yield (0, user_service_1.dellByIdService)(id);
    return res.status(201).json({
        user,
        success: true,
        message: "user deleted successfully",
    });
}));
const getByIdService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.User.findByIdAndUpdate(id);
    if (!user) {
        throw new utility_class_1.default("No user found", 404);
    }
    return user;
});
exports.getByIdService = getByIdService;
exports.updateMyProfile = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    const data = req.body;
    const profile = yield (0, user_service_1.updateMyProfileDetails)(user.id, data);
    return res
        .status(200)
        .json({ profile, success: true, message: "My profile updated" });
}));
exports.updateUserProfile = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.params.id;
    const data = req.body;
    const profile = yield (0, user_service_1.updateByIdService)(user, data);
    return res
        .status(200)
        .json({ profile, success: true, message: "user updated" });
}));
exports.getUserById = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.params.id;
    const profile = yield (0, exports.getByIdService)(user);
    return res
        .status(200)
        .json({ profile, success: true, message: "user updated" });
}));
//# sourceMappingURL=user.controller.js.map