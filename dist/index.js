"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const orders_1 = __importDefault(require("./handlers/orders"));
const products_1 = __importDefault(require("./handlers/products"));
const users_1 = __importDefault(require("./handlers/users"));
const app = (0, express_1.default)();
const address = "localhost:3000";
app.use(body_parser_1.default.json());
app.use(express_1.default.json());
app.get('/', function (_req, res) {
    res.send('Hello World!');
});
app.use(orders_1.default);
app.use(products_1.default);
app.use(users_1.default);
app.listen(3000, function () {
    console.log(`starting app on: ${address}`);
});
//# sourceMappingURL=index.js.map