import fs from "fs";
import app from "./app";
import http from "http";
import https from "https";
import dotenv from "dotenv";

const isProduction = process.env.NODE_ENV == "production";

const sslOptions: any = isProduction
  ? {
      key: fs.readFileSync("/linux-path/privkey.pem"),
      cert: fs.readFileSync("/linux-path/fullchain.pem"),
    }
  : undefined;

const PORT = isProduction ? 443 : 4000;

const server = isProduction
  ? https.createServer(sslOptions, app)
  : http.createServer(app);

dotenv.config();

server.listen(PORT, () => {
  if (isProduction) {
    console.log(`server is running on http aws 443 live on aws`);
  } else {
    console.log(`server is running on http localhost 4000`);
  }
});

if (isProduction) {
  http
    .createServer((req, res) => {
      res.writeHead(301, {
        Location: "https://" + req.headers["host"] + req.url,
      });
      res.end();
    })
    .listen(80);
}
