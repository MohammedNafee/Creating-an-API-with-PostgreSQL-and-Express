//@ts-ignore
import client from '../database';

export type Order = {
    id: number;
    order_date: Date;
};

export class OrderStore {
    // Methods for creating, retrieving, updating, and deleting orders can be added here

    async index(): Promise<Order[]> {
        // Implementation for retrieving all orders
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM orders';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Unable to retrieve orders: ${err}`);
        }
    };

    async show(id: number): Promise<Order> {
        // Implementation for retrieving a specific order by ID
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM orders WHERE id=($1)';
            const result = await conn.query(sql, [id]);
            conn.release();

            if (result.rows.length) {
                return result.rows[0];
            } else {
                throw new Error(`Order with id ${id} not found`);
            }
        } catch (err) {
            throw new Error(`Unable to retrieve order: ${err}`);
        }
    };

    async create(o: Order): Promise<Order> {
        // Implementation for creating a new order
        try {
            const conn = await client.connect();
            const sql = 'INSERT INTO orders (order_date) VALUES ($1) RETURNING *';
            const result = await conn.query(sql, [o.order_date]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Unable to create order: ${err}`);
        }
    };

    async delete(id: number): Promise<Order> {
        // Implementation for deleting an order by ID
        try {
            const conn = await client.connect();
            const sql = 'DELETE FROM orders WHERE id=($1) RETURNING *';
            const result = await conn.query(sql, [id]);
            conn.release();
            if (result.rows.length) {
                return result.rows[0];
            } else {
                throw new Error(`Order with id ${id} not found`);
            }
        } catch (err) {
            throw new Error(`Unable to delete order: ${err}`);
        }
    };

    async update(id: number, o: Order): Promise<Order> {
        try {
            const conn = await client.connect();
            const sql = 'UPDATE orders SET order_date = $1 WHERE id = $2 RETURNING *';
            const result = await conn.query(sql, [o.order_date, id]);
            conn.release();

            if (result.rows.length) {
                return result.rows[0];
            } else {
                throw new Error(`Order with id ${id} not found`);
            }
        } catch (err) {
            throw new Error(`Unable to update order: ${err}`);
        }
    };

    // Add a product to an order
    // This method assumes there is an order_products join table with order_id, product_id, and quantity columns
    // This is a many-to-many relationship between orders and products
    async addProduct(quantity: number, orderId: number, productId: number): Promise<Order> {
        try {
            const conn = await client.connect();
            
            // sql to insert into order_products join table
            const sql = 'INSERT INTO order_products (order_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *';
            const result = await conn.query(sql, [orderId, productId, quantity]);
            
            conn.release();
            
            return result.rows[0];
        } catch (err) {
            throw new Error(`Unable to add product to order: ${err}`);
        }
    };
    
    // Remove a product from an order
    async removeProduct(orderId: number, productId: number): Promise<Order> {
        try {
            const conn = await client.connect();
            const sql = 'DELETE FROM order_products WHERE order_id = $1 AND product_id = $2 RETURNING *';
            const result = await conn.query(sql, [orderId, productId]);
            conn.release();
            if (result.rows.length) {
                return result.rows[0];
            } else {
                throw new Error(`Product with id ${productId} not found in order ${orderId}`);
            }
        } catch (err) {
            throw new Error(`Unable to remove product from order: ${err}`);
        }
    };
}