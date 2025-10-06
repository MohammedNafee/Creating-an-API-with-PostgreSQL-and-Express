"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = require("../models/product");
const productRoutes = require('express').Router();
const store = new product_1.ProductStore();
const index = async (_req, res) => {
    try {
        const products = await store.index();
        res.json(products);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const show = async (req, res) => {
    const id = req.params.id;
    try {
        const product = await store.show(id);
        res.json(product);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const create = async (req, res) => {
    const product = req.body;
    try {
        const newProduct = await store.create(product);
        res.status(201).json(newProduct);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const update = async (req, res) => {
    const id = req.params.id;
    const product = req.body;
    try {
        const updatedProduct = await store.update(id, product);
        res.json(updatedProduct);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const deleteProduct = async (req, res) => {
    const id = req.params.id;
    try {
        const deletedProduct = await store.delete(id);
        res.json(deletedProduct);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
productRoutes.get('/api/products', index);
productRoutes.get('/api/products/:id', show);
productRoutes.post('/api/products', create);
productRoutes.put('/api/products/:id', update);
productRoutes.delete('/api/products/:id', deleteProduct);
exports.default = productRoutes;
//# sourceMappingURL=products.js.map