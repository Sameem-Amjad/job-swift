"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const express_mongo_sanitize_1 = __importDefault(require("express-mongo-sanitize"));
function default_1(app) {
    // Logging with morgan and wintons
    // TODO:
    // error middleware
    // app.use(errorMiddleware);
    // Enabling cors
    app.use((0, cors_1.default)());
    // Setting public folder
    app.use(express_1.default.static("public"));
    //sanitizing the body the having mongo operators
    app.use((0, express_mongo_sanitize_1.default)());
    // Parsing req bodies
    app.use(express_1.default.json());
    //   app.use(bodyParser.text());
    //   app.use(bodyParser.urlencoded({ extended: true }));
    //   app.use(bodyParser.json());
    //   app.set("view engine", "ejs");
}
//# sourceMappingURL=middleware.js.map