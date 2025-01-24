"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const customer_controller_1 = require("./customer.controller");
const router = express_1.default.Router();
// api/v1/customer/ here
router.route("/").get(customer_controller_1.getAll).post(customer_controller_1.create);
router.route("/:id").get(customer_controller_1.getById).put(customer_controller_1.updateById).delete(customer_controller_1.deleteById);
exports.default = router;
//# sourceMappingURL=customer.routes.js.map