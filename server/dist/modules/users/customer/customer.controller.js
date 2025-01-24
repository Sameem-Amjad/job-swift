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
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = exports.deleteById = exports.updateById = exports.getById = exports.getAll = void 0;
const customer_service_1 = require("./customer.service");
const error_1 = require("../../../middlewares/error");
exports.getAll = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const customers = yield (0, customer_service_1.getAllService)();
    return res.send({ succes: true, customers: customers });
}));
exports.getById = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const customer = yield (0, customer_service_1.getByIdService)((_a = req === null || req === void 0 ? void 0 : req.params) === null || _a === void 0 ? void 0 : _a.id);
    return res.send({ succes: true, customer: customer });
}));
exports.updateById = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const customer = yield (0, customer_service_1.updateByIdService)((_a = req === null || req === void 0 ? void 0 : req.params) === null || _a === void 0 ? void 0 : _a.id, req.body);
    return res.send({
        succes: true,
        customer,
        message: "customer updated successfully!",
    });
}));
exports.deleteById = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const customer = yield (0, customer_service_1.deleteByIdService)((_a = req === null || req === void 0 ? void 0 : req.params) === null || _a === void 0 ? void 0 : _a.id);
    return res.send({
        succes: true,
        customer,
        message: "customer deleted successfully!",
    });
}));
exports.create = (0, error_1.TryCatch)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const customer = yield (0, customer_service_1.createService)(req.body);
    return res.send({
        succes: true,
        customer,
        message: "customer created successfully!",
    });
}));
//# sourceMappingURL=customer.controller.js.map