# Creating an API with PostgreSQL and Express

A RESTful JSON API built using Node.js, Express, and PostgreSQL.  
Features include user authentication (JWT), password hashing (bcrypt), CRUD operations, and database migrations.

---

## Features

- User signup and login using JWT tokens  
- Secure password hashing with bcrypt + pepper/salt  
- CRUD operations on resources (e.g. orders, users)  
- Protected routes requiring valid JWT  
- PostgreSQL database with query models  
- Database migrations (for managing schema)  
- Clean architecture & separation of concerns  

---

## Getting Started

### Prerequisites

- Node.js (v14+, or whichever version you prefer)  
- PostgreSQL database  
- npm or yarn  

---

### Setup

1. Clone the repository  
   ```bash
   git clone https://github.com/MohammedNafee/Creating-an-API-with-PostgreSQL-and-Express.git
   cd Creating-an-API-with-PostgreSQL-and-Express
   ```

2. Install dependencies  
   ```bash
   npm install
   # or
   yarn install
   ```

---

### Environment Variables

Create a `.env` file in the project root (same level as `package.json`) with the following variables:

```
POSTGRES_HOST=your_db_host
POSTGRES_DB=your_db_name
POSTGRES_USER=your_db_user
POSTGRES_PASSWORD=your_db_password

BCRYPT_SALT_ROUNDS=10
BCRYPT_PASSWORD_SALT=someSecretPepper

TOKEN_SECRET=yourJwtSecretKey
```

> ⚠️ Make sure `.env` is not checked into Git (add it to `.gitignore`).

---

### Database Migrations

If you have migration scripts or tools (e.g. using `db-migrate` or similar), run them to set up the tables.  
E.g.:

```bash
db-migrate create orders-table --sql-file
```

```bash
db-migrate up
```
---

### Running the Server

Start the server in development (with auto-reload, e.g. using `nodemon`):

```bash
npm start
```

The API will typically run at `http://localhost:3000` (or whichever port you configured).

---

## API Endpoints

Below is a summary of key routes. All routes are prefixed with `/api`.

### User Routes

| Method | Path                      | Description                  | Request Body                         | Response                         |
|--------|---------------------------|------------------------------|--------------------------------------|----------------------------------|
| POST   | `/api/users`              | Register new user            | `{ "username": "...", "password": "..." }` | `{ "token": "jwt_here" }`        |
| POST   | `/api/users/authenticate` | Login / get JWT               | `{ "username": "...", "password": "..." }` | `{ "token": "jwt_here" }` or 401  |

### Order Routes

| Method | Path                 | Description                  | Protected? | Request Body | Response |
|--------|----------------------|------------------------------|------------|--------------|----------|
| GET    | `/api/orders`         | List all orders               | Yes / maybe | —            | Array of orders |
| GET    | `/api/orders/:id`     | Get a specific order by ID    | Yes / maybe | —            | Single order object |
| POST   | `/api/orders`         | Create new order              | Yes        | Order data   | Created order object |
| DELETE | `/api/orders/:id`     | Delete an order by ID         | Yes        | —            | (Possibly confirmation) |

### Order‑Product Routes

| Method | Path                                     | Description                    | Protected? | Request Body | Response |
|--------|------------------------------------------|--------------------------------|------------|--------------|----------|
| POST   | `/api/orders/:orderId/products`          | Add a product to a given order | Yes        | `{ "productId": x, "quantity": y }` | Order‑product relation / updated order |

> Note: adjust which endpoints require authentication and how the route protection is done.

---

## Authentication & Authorization

- After a successful login or signup, the server returns a **JWT token**.  
- Include this token in `Authorization` header when calling protected routes:  
  ```
  Authorization: Bearer <your_token_here>
  ```
- The server verifies the token in protected endpoints to allow or deny access.  
- Passwords are hashed using bcrypt with a salt and a “pepper” (an additional secret string).

---

## Project Structure

A possible directory structure looks like this:

```
/migrations
/src
  /handlers          ← route handlers
  /models            ← database access / business logic
  database.ts        ← DB client setup
  server.ts          ← main Express app
.gitignore
package.json
tsconfig.json
.env
```

You may also have a `dist/` folder if you transpile TypeScript to JavaScript.

---

## Technologies

- Node.js / Express  
- TypeScript  
- PostgreSQL  
- bcrypt (for password hashing)  
- jsonwebtoken (for JWT auth)  
- dotenv (for environment variables)  


