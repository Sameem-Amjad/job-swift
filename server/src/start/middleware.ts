import express, { Application } from "express";
import cors from "cors";
import { errorMiddleware } from "../middlewares/error";
import ExpressMongoSanitize from "express-mongo-sanitize";

export default function (app: Application) {
  // Logging with morgan and wintons
  // TODO:

  // error middleware
  // app.use(errorMiddleware);

  // Enabling cors
  app.use(cors());

  // Setting public folder
  app.use(express.static("public"));

  //sanitizing the body the having mongo operators
  app.use(ExpressMongoSanitize());

  // Parsing req bodies
  app.use(express.json());
  //   app.use(bodyParser.text());
  //   app.use(bodyParser.urlencoded({ extended: true }));
  //   app.use(bodyParser.json());
  //   app.set("view engine", "ejs");
}
