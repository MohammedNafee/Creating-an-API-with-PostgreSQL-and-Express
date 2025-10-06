import express from 'express';
import { Request, Response } from 'express';
import { User, UserStore } from '../models/user';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const userRoutes = express.Router();
const userStore = new UserStore();

const index = async (_req: Request, res: Response) => {
    try {
        const users = await userStore.index();
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

const create = async (req: Request, res: Response) => {
    const user: User ={
        id: 0, // id will be set by the database
        username: req.body.username, 
        password_hash: req.body.password
    };
    try {
        const newUser = await userStore.create(user);

        var token = jwt.sign(
            { user: newUser }, 
            process.env.TOKEN_SECRET as string
        );
        
        res.json(token);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
};

const authenticate = async (req: Request, res: Response) => {
    const user: User = {
        id: 0, // id is not needed for authentication
        username: req.body.username,
        password_hash: req.body.password
    };
    try {
        const authenticatedUser = await userStore.authenticate(user.username, user.password_hash);
        if (authenticatedUser) {
            var token = jwt.sign({ user: authenticatedUser }, process.env.TOKEN_SECRET as string);
            res.json(token);
        } else {
            res.status(401).json({ error: 'Invalid username or password' });
        }
    } catch (error) {
        console.error('Error authenticating user:', error);
        res.status(500).json({ error: 'Failed to authenticate user' });
    }
};

userRoutes.get('/api/users', index);
userRoutes.post('/api/users', create);
userRoutes.post('/api/users/authenticate', authenticate);   
export default userRoutes;