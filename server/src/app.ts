import express from "express";
import configureRoutes from "./start/routes";
import configureDatabase from "./start/database";
import configureMiddlwares from "./start/middleware";

const app = express();

app.get("/", async (req, res) => {
  res.send("Server is working");
});

configureDatabase();
configureMiddlwares(app);
configureRoutes(app);

export default app;
