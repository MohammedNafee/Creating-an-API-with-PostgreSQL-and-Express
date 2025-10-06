"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_1 = require("../models/user");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const userRoutes = express_1.default.Router();
const userStore = new user_1.UserStore();
const index = async (_req, res) => {
    try {
        const users = await userStore.index();
        res.json(users);
    }
    catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};
const create = async (req, res) => {
    const user = {
        id: 0, // id will be set by the database
        username: req.body.username,
        password_hash: req.body.password
    };
    try {
        const newUser = await userStore.create(user);
        var token = jsonwebtoken_1.default.sign({ user: newUser }, process.env.TOKEN_SECRET);
        res.json(token);
    }
    catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
};
const authenticate = async (req, res) => {
    const user = {
        id: 0, // id is not needed for authentication
        username: req.body.username,
        password_hash: req.body.password
    };
    try {
        const authenticatedUser = await userStore.authenticate(user.username, user.password_hash);
        if (authenticatedUser) {
            var token = jsonwebtoken_1.default.sign({ user: authenticatedUser }, process.env.TOKEN_SECRET);
            res.json(token);
        }
        else {
            res.status(401).json({ error: 'Invalid username or password' });
        }
    }
    catch (error) {
        console.error('Error authenticating user:', error);
        res.status(500).json({ error: 'Failed to authenticate user' });
    }
};
userRoutes.get('/api/users', index);
userRoutes.post('/api/users', create);
userRoutes.post('/api/users/authenticate', authenticate);
exports.default = userRoutes;
//# sourceMappingURL=users.js.map