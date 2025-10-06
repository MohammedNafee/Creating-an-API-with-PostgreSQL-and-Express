"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const order_1 = require("../models/order");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const orderRoutes = express_1.default.Router();
const orderStore = new order_1.OrderStore();
const index = async (_req, res) => {
    try {
        const orders = await orderStore.index();
        res.json(orders);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const show = async (req, res) => {
    const id = req.params.id;
    try {
        const order = await orderStore.show(id);
        res.json(order);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const create = async (req, res) => {
    const order = {
        id: 0, // id will be set by the database
        order_date: new Date(req.body.order_date),
    };
    try {
        const newOrder = await orderStore.create(order);
        res.status(201).json(newOrder);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const update = async (req, res) => {
    const id = req.params.id;
    const order = {
        id: id,
        order_date: new Date(req.body.order_date),
    };
    try {
        const updatedOrder = await orderStore.update(id, order);
        res.json(updatedOrder);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const deleteOrder = async (req, res) => {
    const id = req.params.id;
    try {
        const deletedOrder = await orderStore.delete(id);
        res.json(deletedOrder);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const addProduct = async (req, res) => {
    try {
        const authorizationHeader = req.headers.authorization;
        const token = authorizationHeader?.split(' ')[1];
        jsonwebtoken_1.default.verify(token, process.env.TOKEN_SECRET);
    }
    catch (err) {
        res.status(401).json({ error: 'Access denied, invalid token' });
        return;
    }
    // Get the product details from the request body
    const { quantity, productId } = req.body;
    // Get the orderId from the request parameters
    const orderId = req.params.orderId;
    try {
        const addedProduct = await orderStore.addProduct(quantity, orderId, productId);
        res.json(addedProduct);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const removeProduct = async (req, res) => {
    const orderId = req.params.orderId;
    const productId = req.params.productId;
    try {
        const removedProduct = await orderStore.removeProduct(orderId, productId);
        res.json(removedProduct);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
orderRoutes.get('/api/orders', index);
orderRoutes.get('/api/orders/:id', show);
orderRoutes.post('/api/orders', create);
orderRoutes.put('/api/orders/:id', update);
orderRoutes.post('/api/orders/:orderId/products', addProduct);
orderRoutes.delete('/api/orders/:orderId/products/:productId', removeProduct);
orderRoutes.delete('/api/orders/:id', deleteOrder);
exports.default = orderRoutes;
//# sourceMappingURL=orders.js.map