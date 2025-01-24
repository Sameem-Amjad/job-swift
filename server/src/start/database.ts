import mongoose from "mongoose";
import { MONGO } from "../config/config";

export default async function () {
  mongoose
    .connect(MONGO.MONGO_ATLAS_URI!, {
      dbName: "careerseal",
    })
    .then(() => {
      console.log("Database connected!");
    })
    .catch((err) => {
      console.log("error while connecting to database", err);
    });
}
