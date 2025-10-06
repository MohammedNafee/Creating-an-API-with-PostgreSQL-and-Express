"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductStore = void 0;
//@ts-ignore
const database_1 = __importDefault(require("../database"));
class ProductStore {
    // Methods for creating, retrieving, updating, and deleting products can be added here
    async index() {
        // Implementation for retrieving all products
        try {
            const conn = await database_1.default.connect();
            const sql = 'SELECT * FROM products';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        }
        catch (err) {
            throw new Error(`Unable to retrieve products: ${err}`);
        }
    }
    async show(id) {
        // Implementation for retrieving a specific product by ID
        try {
            const conn = await database_1.default.connect();
            const sql = 'SELECT * FROM products WHERE id=($1)';
            const result = await conn.query(sql, [id]);
            conn.release();
            if (result.rows.length) {
                return result.rows[0];
            }
            else {
                throw new Error(`Product with id ${id} not found`);
            }
        }
        catch (err) {
            throw new Error(`Unable to retrieve product: ${err}`);
        }
    }
    async create(p) {
        // Implementation for creating a new product
        try {
            const conn = await database_1.default.connect();
            const sql = 'INSERT INTO products (name, description, price) VALUES ($1, $2, $3) RETURNING *';
            const result = await conn.query(sql, [p.name, p.description, p.price]);
            conn.release();
            return result.rows[0];
        }
        catch (err) {
            throw new Error(`Unable to create product: ${err}`);
        }
    }
    async delete(id) {
        // Implementation for deleting a product by ID
        try {
            const conn = await database_1.default.connect();
            const sql = 'DELETE FROM products WHERE id=($1) RETURNING *';
            const result = await conn.query(sql, [id]);
            conn.release();
            if (result.rows.length) {
                return result.rows[0];
            }
            else {
                throw new Error(`Product with id ${id} not found`);
            }
        }
        catch (err) {
            throw new Error(`Unable to delete product: ${err}`);
        }
    }
    async update(id, p) {
        try {
            const conn = await database_1.default.connect();
            const sql = 'UPDATE products SET name = $1, description = $2, price = $3 WHERE id = $4 RETURNING *';
            const result = await conn.query(sql, [p.name, p.description, p.price, id]);
            conn.release();
            if (result.rows.length) {
                return result.rows[0];
            }
            else {
                throw new Error(`Product with id ${id} not found`);
            }
        }
        catch (err) {
            throw new Error(`Unable to update product: ${err}`);
        }
    }
}
exports.ProductStore = ProductStore;
;
//# sourceMappingURL=product.js.map