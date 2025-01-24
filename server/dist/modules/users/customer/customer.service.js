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
exports.createService = exports.getByIdService = exports.updateByIdService = exports.deleteByIdService = exports.getAllService = void 0;
const utility_class_1 = __importDefault(require("../../../utils/utility-class"));
const customer_model_1 = require("./customer.model");
const getAllService = () => __awaiter(void 0, void 0, void 0, function* () {
    let customers = yield customer_model_1.Customer.find({});
    return customers;
});
exports.getAllService = getAllService;
const deleteByIdService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const customer = yield customer_model_1.Customer.findByIdAndDelete(id);
    if (!customer) {
        throw new utility_class_1.default("No customer found", 404);
    }
    return customer;
});
exports.deleteByIdService = deleteByIdService;
const updateByIdService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const customer = yield customer_model_1.Customer.findByIdAndUpdate(id, data, { new: true });
    if (!customer) {
        throw new utility_class_1.default("No customer found", 404);
    }
    return customer;
});
exports.updateByIdService = updateByIdService;
const getByIdService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const customer = yield customer_model_1.Customer.findByIdAndUpdate(id);
    if (!customer) {
        throw new utility_class_1.default("No customer found", 404);
    }
    return customer;
});
exports.getByIdService = getByIdService;
const createService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const customer = yield customer_model_1.Customer.create(Object.assign({}, data));
    return customer;
});
exports.createService = createService;
//# sourceMappingURL=customer.service.js.map