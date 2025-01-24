import { Application } from "express";

import {
  customerRoutes,
  userRoutes
} from "../modules/routes";
import { errorMiddleware } from "../middlewares/error";

export default function (app: Application) {
  // Route Handlers
  app.use("/api/v1/customer", customerRoutes);
  app.use("/api/v1/user", userRoutes);
  // app.use(
  //   "/api/v1/production-batch-inspection",
  //   productionBatchInspectionRoutes
  // );

  app.get("/", async (req: any, res: any) => {
    res.send({
      message: `Careerseal Server is working fine on localhost`,
    });
  });

  app.get("/dev", async (req: Request, res: any) => {
    res.send({
      names: ["Obaid ur rehman"]
    });
  });

  app.use(errorMiddleware);

  //   app.use("/*", (req, res, next) => {
  //     next(new ErrorHandler("the route is not present", 400));
  //   });
  //   app.use(Errors);
}
