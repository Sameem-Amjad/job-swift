"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const app_1 = __importDefault(require("./app"));
const http_1 = __importDefault(require("http"));
const https_1 = __importDefault(require("https"));
const dotenv_1 = __importDefault(require("dotenv"));
const isProduction = process.env.NODE_ENV == "production";
const sslOptions = isProduction
    ? {
        key: fs_1.default.readFileSync("/linux-path/privkey.pem"),
        cert: fs_1.default.readFileSync("/linux-path/fullchain.pem"),
    }
    : undefined;
const PORT = isProduction ? 443 : 4000;
const server = isProduction
    ? https_1.default.createServer(sslOptions, app_1.default)
    : http_1.default.createServer(app_1.default);
dotenv_1.default.config();
server.listen(PORT, () => {
    if (isProduction) {
        console.log(`server is running on http aws 443 live on aws`);
    }
    else {
        console.log(`server is running on http localhost 4000`);
    }
});
if (isProduction) {
    http_1.default
        .createServer((req, res) => {
        res.writeHead(301, {
            Location: "https://" + req.headers["host"] + req.url,
        });
        res.end();
    })
        .listen(80);
}
//# sourceMappingURL=index.js.map