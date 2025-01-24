"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const schema = new mongoose_1.default.Schema({
    code: String,
    email: String,
}, {
    timestamps: true
});
const VerficationCode = mongoose_1.default.model("VerificationCode", schema);
exports.default = VerficationCode;
//# sourceMappingURL=VerficationCode.model.js.map