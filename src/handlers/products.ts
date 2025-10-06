import { Request, Response } from 'express';
import { Product, ProductStore } from '../models/product';

const productRoutes = require('express').Router();

const store = new ProductStore();

const index = async (_req: Request, res: Response) => {
    try {
        const products = await store.index(); 
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const show = async (req: Request, res: Response) => {
    const id = req.params.id as unknown as number;
    try {
        const product = await store.show(id);
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const create = async (req: Request, res: Response) => {
    const product: Product = req.body;
    try {
        const newProduct = await store.create(product);
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const update = async (req: Request, res: Response) => {
    const id = req.params.id as unknown as number;
    const product: Product = req.body;
    try {
        const updatedProduct = await store.update(id, product);
        res.json(updatedProduct);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteProduct = async (req: Request, res: Response) => {
    const id = req.params.id as unknown as number;
    try {
        const deletedProduct = await store.delete(id);
        res.json(deletedProduct);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

productRoutes.get('/api/products', index);
productRoutes.get('/api/products/:id', show);
productRoutes.post('/api/products', create);
productRoutes.put('/api/products/:id', update);
productRoutes.delete('/api/products/:id', deleteProduct);

export default productRoutes;
