"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserStore = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const database_1 = __importDefault(require("../database"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class UserStore {
    async index() {
        const conn = await database_1.default.connect();
        const sql = 'SELECT id, username FROM users';
        const result = await conn.query(sql);
        conn.release();
        return result.rows;
    }
    ;
    async hashPassword(password) {
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS);
        const salt = await bcrypt_1.default.genSalt(saltRounds);
        return bcrypt_1.default.hash(password + process.env.BCRYPT_PASSWORD_SALT, salt);
    }
    ;
    async create(user) {
        // @ts-ignore
        const conn = await database_1.default.connect();
        const sql = 'INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING *';
        const hashedPassword = await this.hashPassword(user.password_hash);
        const result = await conn.query(sql, [user.username, hashedPassword]);
        conn.release();
        return result.rows[0];
    }
    ;
    async authenticate(username, password) {
        const conn = await database_1.default.connect();
        const sql = 'SELECT * FROM users WHERE username = $1';
        const result = await conn.query(sql, [username]);
        conn.release();
        if (result.rows.length) {
            const user = result.rows[0];
            const pepper = process.env.BCRYPT_PASSWORD_SALT;
            const isValid = await bcrypt_1.default.compare(password + pepper, user.password_hash);
            console.log('User authentication:', isValid);
            return isValid ? user : null;
        }
        return null;
    }
    ;
}
exports.UserStore = UserStore;
//# sourceMappingURL=user.js.map