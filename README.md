# Mini User API

A simple Node.js + Express REST API with routing, middleware, and basic authentication.

---

## Setup

```bash
npm install
node server.js
```

Server starts at **http://localhost:3000**

---

## Routes

### Root
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/` | Health check → `"Server Running"` |

### Users
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get user by ID *(Bonus)* |
| POST | `/users` | Create a new user |
| DELETE | `/users/:id` | Delete a user by ID |

### Auth
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/login` | Basic login check |

---

## Usage Examples (Postman / curl)

### POST /users
```json
POST http://localhost:3000/users
Body: { "name": "Alice", "email": "alice@example.com" }
```

### POST /login
```json
POST http://localhost:3000/login
Body: { "email": "admin@gmail.com", "password": "1234" }
```

### DELETE /users/:id
```
DELETE http://localhost:3000/users/1
```

---

## Response Format

All responses follow this structure:
```json
{
  "message": "Operation successful",
  "time": "10:45:00 AM"
}
```

---

## Middleware

Every request logs to the console:
```
Request received at: 10:45:00 AM
GET /users
```

---

## Validation Rules

| Scenario | Response |
|----------|----------|
| Missing `name` or `email` on POST /users | 400 – Both fields required |
| Duplicate email | 409 – Email already registered |
| User not found (GET/DELETE) | 404 – User not found |
| Missing fields on POST /login | 400 – All fields required |
| Wrong credentials | 401 – Invalid Credentials |

---

## Hardcoded Admin
```
email:    admin@gmail.com
password: 1234
```
