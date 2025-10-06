import bcrypt from 'bcrypt';
import client from '../database';
import dotenv from 'dotenv';

dotenv.config();

export type User = {
    id: number;
    username: string;
    password_hash: string;
};

export class UserStore {
    async index(): Promise<User[]> {
        const conn = await client.connect();

        const sql = 'SELECT id, username FROM users';
        const result = await conn.query(sql);
        
        conn.release();
        
        return result.rows;
    };

    async hashPassword(password: string): Promise<string> {
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS as string);
        const salt = await bcrypt.genSalt(saltRounds);
        return bcrypt.hash(password + process.env.BCRYPT_PASSWORD_SALT, salt);
    };

    async create(user: User): Promise<User> {
        // @ts-ignore
        const conn = await client.connect();
        const sql = 'INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING *';
        
        const hashedPassword = await this.hashPassword(user.password_hash);

        const result = await conn.query(sql, [user.username, hashedPassword]);
        
        conn.release();

        return result.rows[0];
    };

    async authenticate(username: string, password: string): Promise<User | null> {
        const conn = await client.connect();
        const sql = 'SELECT * FROM users WHERE username = $1';
        
        const result = await conn.query(sql, [username]);
        conn.release();

        if (result.rows.length) {
            const user = result.rows[0];
            
            const pepper = process.env.BCRYPT_PASSWORD_SALT;
            const isValid = await bcrypt.compare(password + pepper, user.password_hash);
            console.log('User authentication:', isValid);
            
            return isValid ? user : null;
        }
        return null;
    };
}