import express from 'express';
import { Request, Response } from 'express';
import { Order, OrderStore } from '../models/order';
import jwt, { JsonWebTokenError } from 'jsonwebtoken';

const orderRoutes = express.Router();
const orderStore = new OrderStore();

const index = async (_req: Request, res: Response) => {
    try {
        const orders = await orderStore.index();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const show = async (req: Request, res: Response) => {
    const id = req.params.id as unknown as number;
    try {
        const order = await orderStore.show(id);
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const create = async (req: Request, res: Response) => {
    const order: Order = {
        id: 0, // id will be set by the database
        order_date: new Date(req.body.order_date),
    };
    try {
        const newOrder = await orderStore.create(order);
        res.status(201).json(newOrder);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const update = async (req: Request, res: Response) => {
    const id = req.params.id as unknown as number;
    const order: Order = {
        id: id,
        order_date: new Date(req.body.order_date),
    };
    try {
        const updatedOrder = await orderStore.update(id, order);
        res.json(updatedOrder);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteOrder = async (req: Request, res: Response) => {
    const id = req.params.id as unknown as number;
    try {
        const deletedOrder = await orderStore.delete(id);
        res.json(deletedOrder);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const addProduct = async (req: Request, res: Response) => {
    try {
        const authorizationHeader = req.headers.authorization;
        const token = authorizationHeader?.split(' ')[1];
        jwt.verify(token as string, process.env.TOKEN_SECRET as string);
    } catch (err) {
        res.status(401).json({ error: 'Access denied, invalid token' });
        return;
    }
    // Get the product details from the request body
    const { quantity, productId } = req.body;
    // Get the orderId from the request parameters
    const orderId = req.params.orderId as unknown as number;
    try {
        const addedProduct = await orderStore.addProduct(quantity, orderId, productId);
        res.json(addedProduct);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const removeProduct = async (req: Request, res: Response) => {
    const orderId = req.params.orderId as unknown as number;
    const productId = req.params.productId as unknown as number;
    try {
        const removedProduct = await orderStore.removeProduct(orderId, productId);
        res.json(removedProduct);
    } catch (err) {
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
export default orderRoutes;
