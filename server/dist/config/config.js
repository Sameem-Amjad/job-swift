"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MONGO = exports.SERVER = exports.SERVER_PORT = exports.SERVER_HOSTNAME = exports.MONGO_LOCAL_URI = exports.MONGO_ATLAS_URI = exports.JWT_SECRET = exports.NODE_ENV = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.NODE_ENV = process.env.NODE_ENV;
exports.JWT_SECRET = process.env.JWT_SECRET;
exports.MONGO_ATLAS_URI = process.env.MONGO_ATLAS_URI;
exports.MONGO_LOCAL_URI = process.env.MONGO_LOCAL_URI;
exports.SERVER_HOSTNAME = process.env.SERVER_HOSTNAME || "localhost";
exports.SERVER_PORT = process.env.SERVER_PORT ? Number(process.env.SERVER_PORT) : 4000;
exports.SERVER = {
    SERVER_HOSTNAME: exports.SERVER_HOSTNAME,
    SERVER_PORT: exports.SERVER_PORT,
    JWT_SECRET: exports.JWT_SECRET
};
exports.MONGO = {
    MONGO_ATLAS_URI: exports.MONGO_ATLAS_URI,
    MONGO_LOCAL_URI: exports.MONGO_LOCAL_URI,
};
//# sourceMappingURL=config.js.map