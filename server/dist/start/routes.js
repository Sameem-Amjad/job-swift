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
exports.default = default_1;
const routes_1 = require("../modules/routes");
const error_1 = require("../middlewares/error");
function default_1(app) {
    // Route Handlers
    app.use("/api/v1/customer", routes_1.customerRoutes);
    app.use("/api/v1/user", routes_1.userRoutes);
    // app.use(
    //   "/api/v1/production-batch-inspection",
    //   productionBatchInspectionRoutes
    // );
    app.get("/", (req, res) => __awaiter(this, void 0, void 0, function* () {
        res.send({
            message: `Careerseal Server is working fine on localhost`,
        });
    }));
    app.get("/dev", (req, res) => __awaiter(this, void 0, void 0, function* () {
        res.send({
            names: ["Obaid ur rehman"]
        });
    }));
    app.use(error_1.errorMiddleware);
    //   app.use("/*", (req, res, next) => {
    //     next(new ErrorHandler("the route is not present", 400));
    //   });
    //   app.use(Errors);
}
//# sourceMappingURL=routes.js.map