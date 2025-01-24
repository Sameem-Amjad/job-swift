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
exports.getMyDetails = exports.verifyEmailService = exports.createService = exports.loginService = exports.updateByIdService = exports.updateMyProfileDetails = exports.dellByIdService = exports.getAllService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const utility_class_1 = __importDefault(require("../../../utils/utility-class"));
const user_model_1 = require("./user.model");
const config_1 = require("../../../config/config");
const getAllService = () => __awaiter(void 0, void 0, void 0, function* () {
    const Users = yield user_model_1.User.find({});
    return Users;
});
exports.getAllService = getAllService;
const dellByIdService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        let user = yield user_model_1.User.findById(id);
        if (!user) {
            throw new Error("User not found");
        }
        yield user_model_1.User.findByIdAndDelete(id);
        return user_model_1.User;
    }
    catch (error) {
        console.log("errrrr", error.message);
        throw new Error(error.message);
    }
});
exports.dellByIdService = dellByIdService;
const updateMyProfileDetails = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        let details = yield user_model_1.User.findByIdAndUpdate(id, data, {
            new: true,
        });
        return details;
    }
    catch (error) {
        console.log("errrrr", error.message);
        throw new Error(error.message);
    }
});
exports.updateMyProfileDetails = updateMyProfileDetails;
const updateByIdService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        let details = yield user_model_1.User.findByIdAndUpdate(id, data, {
            new: true,
        });
        if (!details) {
            throw new utility_class_1.default("User not found", 404);
        }
        return details;
    }
    catch (error) {
        console.log("errrrr", error.message);
        throw new Error(error.message);
    }
});
exports.updateByIdService = updateByIdService;
const loginService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.User.findOne({ email: data.email });
    console.log(user);
    if (!user) {
        throw new utility_class_1.default("Invalid email or password", 400);
    }
    const isMatch = yield bcrypt_1.default.compare(data.password, user.password);
    if (!isMatch) {
        throw new utility_class_1.default("Incorrect password", 401);
    }
    const token = jsonwebtoken_1.default === null || jsonwebtoken_1.default === void 0 ? void 0 : jsonwebtoken_1.default.sign({ id: user._id, role: user.role }, config_1.JWT_SECRET, {
        expiresIn: "24h",
    });
    return token;
});
exports.loginService = loginService;
const createService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const existingUser = yield user_model_1.User.findOne({ email: data.email });
    if (existingUser) {
        throw new utility_class_1.default("User email already exists", 400);
    }
    // Hash the password
    const hashedPassword = yield bcrypt_1.default.hash(data.password, 10);
    // Generate a random 4-digit verification code
    const verificationCode = Math.floor(1000 + Math.random() * 9000).toString();
    // Hash the verification code before saving
    const hashedVerificationCode = yield bcrypt_1.default.hash(verificationCode, 10);
    // Create a new user with 'isVerified' set to false
    const user = yield user_model_1.User.create(Object.assign(Object.assign({}, data), { password: hashedPassword, verificationCode: hashedVerificationCode, isVerified: false }));
    const token = jsonwebtoken_1.default === null || jsonwebtoken_1.default === void 0 ? void 0 : jsonwebtoken_1.default.sign({ id: user._id, role: user.role }, config_1.JWT_SECRET, {
        expiresIn: "24h",
    });
    return { token, user, verificationCode };
});
exports.createService = createService;
const verifyEmailService = (email, code) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.User.findOne({ email });
    if (!user) {
        throw new utility_class_1.default("User not found", 404);
    }
    if (user.isVerified) {
        throw new utility_class_1.default("Email is already verified", 400);
    }
    const isMatch = yield bcrypt_1.default.compare(code, user.verificationCode || "");
    if (!isMatch) {
        throw new utility_class_1.default("Invalid verification code", 400);
    }
    console.log(isMatch);
    user.isVerified = true;
    user.verificationCode = undefined;
    yield user.save();
});
exports.verifyEmailService = verifyEmailService;
const getMyDetails = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield user_model_1.User.findOne({ _id: id }).select('-password -verificatonCode');
        if (!user) {
            throw new utility_class_1.default("User not found", 404);
        }
        return user;
    }
    catch (error) {
        console.log("errrrr122", error.message);
        throw new Error(error.message);
    }
});
exports.getMyDetails = getMyDetails;
//# sourceMappingURL=user.service.js.map